export type AiResult<T> = { ok: true; data: T; model: string } | { ok: false; reason: 'no_key' | 'error'; message: string };

/**
 * AI provider configuration.
 *
 * LearnyBee supports two providers:
 *  - Gemini (Google AI Studio free tier) — the default when `GEMINI_API_KEY`
 *    (or `GOOGLE_API_KEY`) is set. Uses the native generateContent REST API.
 *  - Any OpenAI-compatible endpoint — used when `AI_API_KEY` is set (or
 *    `AI_BASE_URL` points at one), e.g. OpenAI, Groq, OpenRouter, Ollama.
 *
 * Keys are only read on the server and never sent to the browser.
 */
type Provider = 'gemini' | 'openai';

const GEMINI_DEFAULT_BASE = 'https://generativelanguage.googleapis.com/v1beta';
// Free-tier friendly default. Google mulai membatasi model 2.5 untuk project baru,
// jadi bila model utama tidak tersedia kita coba model gratis lain secara berurutan.
const GEMINI_DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const GEMINI_FALLBACK_MODELS = [
  'gemini-3.8-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash',
  'gemini-flash-latest',
];

function geminiKey() {
  return process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
}

function openaiKey() {
  return process.env.AI_API_KEY || '';
}

export function activeProvider(): Provider | null {
  // Gemini wins when its key is present; an explicit AI_API_KEY + AI_BASE_URL
  // pair can be used instead (or set AI_PROVIDER=openai to force it).
  if (process.env.AI_PROVIDER === 'openai' && openaiKey()) return 'openai';
  if (geminiKey()) return 'gemini';
  if (openaiKey()) return 'openai';
  return null;
}

export function aiConfigured() {
  return activeProvider() !== null;
}

/** Alias kept for API routes that check whether generative AI is active. */
export const aiEnabled = aiConfigured;

export function configuredModel(): string {
  const provider = activeProvider();
  if (provider === 'gemini') return process.env.GEMINI_MODEL ?? GEMINI_DEFAULT_MODEL;
  if (provider === 'openai') return process.env.AI_MODEL ?? 'gpt-4o-mini';
  return 'ringkas-ekstraktif-v1';
}

/** Urutan model Gemini yang dicoba: GEMINI_MODEL (bila diisi) atau default + fallback. */
export function geminiModelCandidates(): string[] {
  if (process.env.GEMINI_MODEL) return [process.env.GEMINI_MODEL];
  return [GEMINI_DEFAULT_MODEL, ...GEMINI_FALLBACK_MODELS];
}

export function modeInfo() {
  const provider = activeProvider();
  if (!provider) {
    return { mode: 'extractive' as const, provider: null, model: 'ringkas-ekstraktif-v1' };
  }
  return { mode: 'ai' as const, provider, model: configuredModel() };
}

type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string };

export async function callChat(
  messages: ChatMessage[],
  opts: { json?: boolean; temperature?: number; maxTokens?: number; timeoutMs?: number } = {},
): Promise<AiResult<string>> {
  const provider = activeProvider();
  if (!provider) return { ok: false, reason: 'no_key', message: 'Kunci API AI belum dikonfigurasi.' };
  const model = configuredModel();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), opts.timeoutMs ?? 45000);
  try {
    const result =
      provider === 'gemini'
        ? await callGemini({ messages, models: geminiModelCandidates(), opts, signal: controller.signal })
        : await callOpenAiCompatible({ messages, model, opts, signal: controller.signal });
    return result;
  } catch (error) {
    return {
      ok: false,
      reason: 'error',
      message: error instanceof Error && error.name === 'AbortError' ? 'Permintaan AI melewati batas waktu.' : 'Gagal menghubungi penyedia AI.',
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function callGemini({
  messages,
  models,
  opts,
  signal,
}: {
  messages: ChatMessage[];
  models: string[];
  opts: { json?: boolean; temperature?: number; maxTokens?: number };
  signal: AbortSignal;
}): Promise<AiResult<string>> {
  let last: AiResult<string> = { ok: false, reason: 'error', message: 'Tidak ada model Gemini yang tersedia.' };
  for (const model of models) {
    const attempt = await callGeminiModel({ messages, model, opts, signal });
    if (attempt.ok) return attempt;
    last = attempt;
    // Hanya lanjut ke model berikutnya bila model tidak dikenal/tidak tersedia.
    // Error lain (kuota, kunci salah, jaringan) langsung dikembalikan.
    if (!isModelUnavailable(attempt)) return attempt;
  }
  return last;
}

function isModelUnavailable(result: AiResult<string>): boolean {
  if (result.ok) return false;
  return /model/i.test(result.message) && /(not found|not supported|tidak ditemukan|404|is not found|unknown name|not available|deprecated|no longer)/i.test(result.message);
}

async function callGeminiModel({
  messages,
  model,
  opts,
  signal,
}: {
  messages: ChatMessage[];
  model: string;
  opts: { json?: boolean; temperature?: number; maxTokens?: number };
  signal: AbortSignal;
}): Promise<AiResult<string>> {
  const key = geminiKey();
  const base = (process.env.GEMINI_API_BASE_URL ?? GEMINI_DEFAULT_BASE).replace(/\/$/, '');
  const systemText = messages
    .filter((m) => m.role === 'system')
    .map((m) => m.content)
    .join('\n\n');
  const contents = messages
    .filter((m) => m.role !== 'system')
    .map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));
  const body: Record<string, unknown> = {
    contents,
    generationConfig: {
      temperature: opts.temperature ?? 0.4,
      maxOutputTokens: opts.maxTokens ?? 1200,
      ...(opts.json ? { responseMimeType: 'application/json' } : {}),
    },
  };
  if (systemText) body.systemInstruction = { parts: [{ text: systemText }] };

  const response = await fetch(`${base}/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify(body),
    signal,
  });
  if (!response.ok) {
    const text = await response.text();
    return {
      ok: false,
      reason: 'error',
      message: `Gemini menolak permintaan (${response.status}). ${text.slice(0, 180)}`,
    };
  }
  const json = (await response.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] }; finishReason?: string }[];
    promptFeedback?: { blockReason?: string };
  };
  const content = (json.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? '').join('').trim();
  if (!content) {
    const reason = json.promptFeedback?.blockReason ?? json.candidates?.[0]?.finishReason;
    return { ok: false, reason: 'error', message: `Gemini mengembalikan respons kosong${reason ? ` (${reason})` : ''}.` };
  }
  return { ok: true, data: content, model };
}

async function callOpenAiCompatible({
  messages,
  model,
  opts,
  signal,
}: {
  messages: ChatMessage[];
  model: string;
  opts: { json?: boolean; temperature?: number; maxTokens?: number };
  signal: AbortSignal;
}): Promise<AiResult<string>> {
  const key = openaiKey();
  const base = (process.env.AI_BASE_URL ?? 'https://api.openai.com/v1').replace(/\/$/, '');
  const response = await fetch(`${base}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model,
      messages,
      temperature: opts.temperature ?? 0.4,
      max_tokens: opts.maxTokens ?? 1200,
      ...(opts.json ? { response_format: { type: 'json_object' } } : {}),
    }),
    signal,
  });
  if (!response.ok) {
    const body = await response.text();
    return {
      ok: false,
      reason: 'error',
      message: `Provider AI menolak permintaan (${response.status}). ${body.slice(0, 180)}`,
    };
  }
  const json = (await response.json()) as { choices?: { message?: { content?: string } }[] };
  const content = json.choices?.[0]?.message?.content ?? '';
  if (!content.trim()) return { ok: false, reason: 'error', message: 'Provider AI mengembalikan respons kosong.' };
  return { ok: true, data: content, model };
}

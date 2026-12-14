export type AiResult<T> = { ok: true; data: T; model: string } | { ok: false; reason: 'no_key' | 'error'; message: string };

export function aiConfigured() {
  return Boolean(process.env.AI_API_KEY);
}

export function modeInfo() {
  return aiConfigured()
    ? { mode: 'ai' as const, model: process.env.AI_MODEL ?? 'gpt-4o-mini' }
    : { mode: 'extractive' as const, model: 'ringkas-ekstraktif-v1' };
}

type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string };

export async function callChat(
  messages: ChatMessage[],
  opts: { json?: boolean; temperature?: number; maxTokens?: number } = {},
): Promise<AiResult<string>> {
  const key = process.env.AI_API_KEY;
  if (!key) return { ok: false, reason: 'no_key', message: 'AI_API_KEY belum dikonfigurasi.' };
  const base = (process.env.AI_BASE_URL ?? 'https://api.openai.com/v1').replace(/\/$/, '');
  const model = process.env.AI_MODEL ?? 'gpt-4o-mini';
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 45000);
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
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!response.ok) {
      const body = await response.text();
      return { ok: false, reason: 'error', message: `Provider AI menolak permintaan (${response.status}). ${body.slice(0, 180)}` };
    }
    const json = (await response.json()) as { choices?: { message?: { content?: string } }[] };
    const content = json.choices?.[0]?.message?.content ?? '';
    if (!content.trim()) return { ok: false, reason: 'error', message: 'Provider AI mengembalikan respons kosong.' };
    return { ok: true, data: content, model };
  } catch (error) {
    return {
      ok: false,
      reason: 'error',
      message: error instanceof Error && error.name === 'AbortError' ? 'Permintaan AI melewati batas waktu.' : 'Gagal menghubungi provider AI.',
    };
  }
}

# LearnyBee

Platform pembelajaran dan pengembangan bisnis untuk pelajar, mahasiswa, dan pelaku UMKM.
Satu basis kode Next.js dengan dua mode terpisah: **Pelajar/Mahasiswa** dan **UMKM**.

Slogan: **From learning to doing.**

## Stack

| Lapisan | Teknologi |
| --- | --- |
| Framework | Next.js 15 (App Router, SSR) |
| Bahasa | TypeScript |
| Styling | Tailwind CSS 3.4 + token merek di `tailwind.config.ts` |
| Font | Fraunces (judul) & Plus Jakarta Sans (isi) via Fontsource |
| Auth & DB | Supabase (PostgreSQL + Row Level Security) |
| Validasi | Zod (`lib/validation.ts`), dipakai di klien dan server |
| Ikon | Lucide |
| Hosting | Vercel |

## Menjalankan secara lokal

```bash
npm install
cp .env.example .env.local   # isi kredensial Supabase
npm run dev                  # http://localhost:3000
npm run build && npm start    # build produksi
```

Variabel lingkungan:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SITE_URL=            # opsional, untuk metadata/OG

# Opsi 1 (disarankan, GRATIS): Gemini API key dari https://aistudio.google.com/apikey
GEMINI_API_KEY=
# GEMINI_MODEL=                    # opsional; kosong = coba otomatis beberapa model gratis

# Opsi 2: endpoint OpenAI-compatible (OpenAI, Groq, OpenRouter, Ollama, …)
AI_API_KEY=
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
# AI_PROVIDER=gemini|openai         # opsional, bila kedua key terisi
```

### Mengaktifkan AI dengan Gemini gratis

1. Buka https://aistudio.google.com/apikey, masuk dengan akun Google, lalu klik
   **Create API key** (tanpa kartu kredit).
2. Tambahkan variabel `GEMINI_API_KEY` di Vercel (Project → Settings →
   Environment Variables, untuk Production/Preview/Development) atau di
   `.env.local` untuk lokal.
3. Redeploy/restart. `lib/ai/provider.ts` otomatis memakai Gemini
   (`generateContent` REST API, header `x-goog-api-key`) — `AI_API_KEY` tidak
   perlu diisi. Bila `GEMINI_MODEL` kosong, provider mencoba model gratis
   secara berurutan (`gemini-3.5-flash-lite` → `gemini-3.8-flash` →
   `gemini-2.5-flash-lite` → `gemini-2.5-flash` → `gemini-flash-latest`) dan
   berhenti di model pertama yang tersedia untuk project tersebut.

Tanpa kunci AI, aplikasi tetap berjalan: Tutor Bee memakai mode panduan, Ringkas
Materi memakai peringkas **ekstraktif** (`ringkas-ekstraktif-v1`), dan tombol
"Jelaskan dengan AI"/"Buat soal dengan AI" tidak ditampilkan. Permukaan yang
tersedia menampilkan peringatan bahwa hasil bukan keluaran model generatif.
Kunci API hanya dibaca di server (`lib/ai/provider.ts`) dan tidak pernah dikirim
ke peramban.

Fitur AI yang aktif saat kunci tersedia:

| Fitur | Rute API | Keterangan |
| --- | --- | --- |
| Tutor AI Bee | `/api/ai/tutor` | chat bertahap sesuai jenjang |
| Ringkas Materi | `/api/ai/summarize` | ringkasan, poin penting, istilah, latihan |
| Jelaskan soal | `/api/ai/explain` | penjelasan langkah untuk soal latihan/kuis/try out |
| Buat soal kuis | `/api/ai/quiz` | soal pilihan ganda baru sesuai topik & jenjang |
| Try out AI | `/api/ai/tryout` | paket try out SNBT sesuai komposisi subtes pilihan |

Model hasil AI selalu diberi label (mis. "Buatan AI" / nama model) dan
disertai pengingat untuk memverifikasi, karena model dapat keliru.

## Peta rute

Publik: `/`, `/company`, `/founders`, `/faq` (10 pertanyaan), `/contact` (form
tersimpan ke tabel `contact_messages`), `/privacy`, `/terms`, `/copyright`,
`/business-academy`.

Preview publik (data contoh berlabel "Contoh Tampilan"): `/preview`,
`/preview/student`, `/preview/umkm`, `/preview/business-academy`,
`/preview/company-profile`.

Auth: `/login`, `/register`, `/forgot-password`, `/reset-password`.

Setelah masuk: `/app/select-mode`.

Mode Pelajar: `/app/student` (+ `learn` dengan pencarian materi `?q=`,
`learn/[level]`, `learn/[level]/[subject]`,
`learn/[level]/[subject]/[chapter]/[lesson]`, `learn/kuliah`,
`learn/kuliah/[major]`, `learn/kuliah/[major]/[semester]/[course]/[chapter]`,
`summarize`, `quiz` dengan opsi soal AI, `planner`, `focus`, `tutor`, `games`,
`tryout` dengan paket AI sesuai subtes, `utbk`). Dashboard menampilkan level XP
dan lencana yang dihitung dari aktivitas nyata.

Mode UMKM: `/app/umkm` (+ `ledger`, `hpp`, `ideas`, `ideas/[slug]`, `tips`).

Bersama: `/app/business-academy` (+ `[slug]`, 11 bab), `/app/settings`.

SEO / mesin pencari: `/sitemap.xml`, `/robots.txt`, dan `/manifest.webmanifest`
dihasilkan dari `app/sitemap.ts`, `app/robots.ts`, dan `app/manifest.ts`. Setiap
halaman publik menetapkan canonical URL-nya sendiri lewat `pageMetadata()` di
`lib/seo.ts`; area `/app` dan `/api` tidak diindeks.

## Keamanan mode

- `middleware.ts` menyegarkan sesi Supabase pada setiap navigasi (token akses
  berumur 1 jam) dan mengalihkan `/app/*` tanpa sesi ke `/login` sebelum
  halaman dirender, sehingga pengguna tidak ter-logout diam-diam.
- `requireMode('student' | 'umkm')` di `lib/auth.ts` mengalihkan permintaan ke
  `/app/select-mode` bila mode aktif berbeda — pembatasan di server, bukan
  sekadar menyembunyikan menu.
- Setiap login diarahkan ke halaman pemilihan mode; mode terakhir hanya menjadi
  saran.
- Berpindah ke mode lain selalu melalui dialog konfirmasi. Bila sebuah halaman
  mode lain dibuka (`?need=`), halaman pemilihan mode menampilkan penjelasan dan
  meminta konfirmasi sebelum berpindah; jalur utama tetap dari **Pengaturan**.
- Opsi "Ingat sesi login" benar-benar berlaku: bila tidak dicentang, cookie sesi
  ditulis tanpa masa berlaku sehingga berakhir saat peramban ditutup.
- Semua tabel data memakai Row Level Security yang mengikat baris ke `auth.uid()`;
  `contact_messages` hanya mengizinkan INSERT publik.

## Skema basis data

15 tabel: `profiles`, `lesson_progress`, `study_activity`, `quiz_attempts`,
`summaries`, `planner_tasks`, `focus_sessions`, `ledger_entries`,
`tryout_attempts`, `academy_progress`, `idea_favorites`, `hpp_calculations`,
`game_scores`, `ai_conversations`, `contact_messages`.

Definisi lengkap (kolom, constraint, indeks, RLS policy, trigger
`handle_new_user`) didokumentasikan di `supabase/migrations/0001_init.sql` dan
ditulis idempoten sehingga aman diterapkan ulang.

## Batasan yang diungkapkan terbuka

- Fitur AI memerlukan kunci API; tanpa kunci, hasil bersifat panduan/ekstraktif.
- Ringkas Materi menerima transkrip YouTube yang ditempel, bukan mengambil video
  secara otomatis; video tidak dianalisis.
- Ekstraksi PDF memakai `pdfjs-dist` dari CDN dan berjalan di peramban; bila
  gagal, UI menyarankan menempel teks.
- Analisis UTBK hanyalah latihan dan bukan prediksi nilai UTBK resmi.
- Tidak ada mode offline; aplikasi memerlukan koneksi internet.
- Data contoh di halaman preview selalu diberi label "Contoh Tampilan".
- Panduan bab kuliah (`learn/kuliah/[major]/...`) adalah kerangka belajar
  (ringkasan, aktivitas, daftar periksa) yang dihasilkan dari nama mata kuliah
  dan topik bab — bukan silabus atau materi resmi kampus.
- Statistik di hero landing dihitung dari berkas konten (32 materi kurikulum,
  6 subtes UTBK, 11 bab Business Academy), bukan angka pemasaran tetap.

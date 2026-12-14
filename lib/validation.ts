import { z } from 'zod';

export const passwordSchema = z
  .string()
  .min(8, 'Password minimal 8 karakter')
  .max(72, 'Password maksimal 72 karakter')
  .regex(/[A-Za-z]/, 'Password harus memuat huruf')
  .regex(/[0-9]/, 'Password harus memuat angka');

export const emailSchema = z
  .string()
  .trim()
  .min(1, 'Email wajib diisi')
  .email('Format email tidak valid')
  .max(254, 'Email terlalu panjang');

export const registerSchema = z
  .object({
    full_name: z
      .string()
      .trim()
      .min(2, 'Nama minimal 2 karakter')
      .max(80, 'Nama maksimal 80 karakter'),
    email: emailSchema,
    password: passwordSchema,
    confirm: z.string(),
  })
  .refine((data) => data.password === data.confirm, {
    message: 'Konfirmasi password tidak cocok',
    path: ['confirm'],
  });

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password wajib diisi'),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Nama minimal 2 karakter').max(120, 'Nama maksimal 120 karakter'),
  email: emailSchema,
  message: z.string().trim().min(10, 'Pesan minimal 10 karakter').max(4000, 'Pesan maksimal 4000 karakter'),
});

export const profileSchema = z.object({
  full_name: z.string().trim().min(2, 'Nama minimal 2 karakter').max(80, 'Nama maksimal 80 karakter'),
  education_level: z.string().max(40).optional().nullable(),
  weekly_goal_minutes: z.coerce.number().int().min(0, 'Minimal 0').max(10080, 'Maksimal 10080 menit'),
  utbk_target: z.coerce.number().int().min(0).max(1200).nullable().optional(),
  business_name: z.string().trim().max(80).optional().nullable(),
  business_type: z.string().trim().max(80).optional().nullable(),
});

export const ledgerSchema = z.object({
  kind: z.enum(['income', 'expense']),
  category: z.string().trim().min(1, 'Kategori wajib diisi').max(60),
  amount: z.coerce.number().positive('Nominal harus lebih dari 0').max(1_000_000_000_000, 'Nominal terlalu besar'),
  entry_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Tanggal tidak valid'),
  note: z.string().trim().max(240, 'Catatan maksimal 240 karakter').optional().nullable(),
});

export const plannerSchema = z.object({
  title: z.string().trim().min(2, 'Judul minimal 2 karakter').max(120),
  subject: z.string().trim().max(60).optional().nullable(),
  due_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Tanggal tidak valid'),
  start_time: z.string().regex(/^\d{2}:\d{2}$/).optional().nullable(),
  duration_minutes: z.coerce.number().int().min(5, 'Minimal 5 menit').max(600, 'Maksimal 600 menit'),
  note: z.string().trim().max(400).optional().nullable(),
  reminder: z.boolean().optional(),
});

export type FieldErrors = Record<string, string>;

export function zodErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path.join('.') || 'form';
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

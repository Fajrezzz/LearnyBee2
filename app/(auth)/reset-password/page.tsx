import type { Metadata } from 'next';
import { ResetPasswordForm } from '@/components/auth/PasswordForms';

export const metadata: Metadata = { title: 'Atur Ulang Password' };

export default function ResetPasswordPage() {
  return <ResetPasswordForm />;
}

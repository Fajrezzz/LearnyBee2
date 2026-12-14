import type { Metadata } from 'next';
import { ResetPasswordForm } from '@/components/auth/PasswordForms';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Atur Ulang Password', path: '/reset-password', noIndex: true });

export default function ResetPasswordPage() {
  return <ResetPasswordForm />;
}

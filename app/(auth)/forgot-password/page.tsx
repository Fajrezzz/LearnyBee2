import type { Metadata } from 'next';
import { ForgotPasswordForm } from '@/components/auth/PasswordForms';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Lupa Password', path: '/forgot-password', noIndex: true });

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}

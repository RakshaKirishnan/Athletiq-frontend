import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Athletiq - Authentication',
  description: 'Sign in or create an account to access Athletiq',
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

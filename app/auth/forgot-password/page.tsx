'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ForgotPasswordForm } from '@/components/auth/forgot-password-form';
import { useAuth } from '@/hooks/use-auth';
import type { ForgotPasswordSchema } from '@/lib/schemas';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { forgotPassword, error, isLoading } = useAuth();

  const handleForgotPassword = async (data: ForgotPasswordSchema) => {
    try {
      const response = await forgotPassword(data);
      // Redirect to reset password with email
      router.push(`/auth/reset-password?email=${encodeURIComponent(response.email)}`);
    } catch (err) {
      // Error is handled by useAuth
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-accent/5 px-4 py-12">
      <div className="w-full max-w-md">
        <Card className="border-2">
          <CardHeader className="space-y-3">
            <div className="space-y-1">
              <CardTitle className="text-2xl">Forgot Password?</CardTitle>
              <CardDescription>
                Enter your email to receive a password reset code
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ForgotPasswordForm
              onSubmit={handleForgotPassword}
              isLoading={isLoading}
              error={error}
            />

            <div className="mt-6 text-center text-sm">
              <Link
                href="/auth/login"
                className="font-medium text-primary hover:underline"
              >
                Back to sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

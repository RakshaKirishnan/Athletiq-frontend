'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ResetPasswordForm } from '@/components/auth/reset-password-form';
import { useAuth } from '@/hooks/use-auth';
import type { ResetPasswordSchema } from '@/lib/schemas';
import { useEffect, useState } from 'react';

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { resetPassword, error, isLoading } = useAuth();
  const [email, setEmail] = useState<string>('');

  useEffect(() => {
    const emailParam = searchParams.get('email');
    if (emailParam) setEmail(emailParam);
  }, [searchParams]);

  const handleResetPassword = async (data: ResetPasswordSchema) => {
    try {
      await resetPassword(data);
      router.push('/auth/login?message=Password+reset+successfully');
    } catch (err) {
      // Error is handled by useAuth
    }
  };

  if (!email) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-accent/5 px-4 py-12">
        <div className="w-full max-w-md">
          <Card className="border-2">
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">Loading...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-accent/5 px-4 py-12">
      <div className="w-full max-w-md">
        <Card className="border-2">
          <CardHeader className="space-y-3">
            <div className="space-y-1">
              <CardTitle className="text-2xl">Reset Password</CardTitle>
              <CardDescription>
                Enter the verification code and your new password
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ResetPasswordForm
              email={email}
              onSubmit={handleResetPassword}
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

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  );
}


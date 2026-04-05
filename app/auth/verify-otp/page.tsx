'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense, useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { OTPVerifyForm } from '@/components/auth/otp-verify-form';
import { useAuth } from '@/hooks/use-auth';
import type { OTPVerifySchema } from '@/lib/schemas';

function VerifyOTPContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { verifyOtp, resendOtp, error, isLoading } = useAuth();
  const [email, setEmail] = useState<string>('');
  const [purpose, setPurpose] = useState<'signup' | 'login' | 'password_reset'>('login');

  useEffect(() => {
    const emailParam = searchParams.get('email');
    const purposeParam = searchParams.get('purpose');

    if (emailParam) setEmail(emailParam);
    if (purposeParam && ['signup', 'login', 'password_reset'].includes(purposeParam)) {
      setPurpose(purposeParam as 'signup' | 'login' | 'password_reset');
    }
  }, [searchParams]);

  const handleVerifyOtp = async (data: OTPVerifySchema) => {
    try {
      await verifyOtp(data);
      router.push('/dashboard');
    } catch {
      // Error is handled by useAuth
    }
  };

  const handleResendOtp = async () => {
    try {
      await resendOtp({ email, purpose });
    } catch {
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
              <CardTitle className="text-2xl">Verify Your Email</CardTitle>
              <CardDescription>
                {purpose === 'signup' && 'Verify your email to complete signup'}
                {purpose === 'login' && 'Verify your email to sign in'}
                {purpose === 'password_reset' && 'Verify your email to reset password'}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <OTPVerifyForm
              email={email}
              purpose={purpose}
              onSubmit={handleVerifyOtp}
              onResendOtp={handleResendOtp}
              isLoading={isLoading}
              error={error}
            />

            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">Wrong email? </span>
              <Link
                href={purpose === 'signup' ? '/auth/signup' : '/auth/login'}
                className="font-medium text-primary hover:underline"
              >
                {purpose === 'signup' ? 'Back to signup' : 'Back to login'}
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function VerifyOTPPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      }
    >
      <VerifyOTPContent />
    </Suspense>
  );
}

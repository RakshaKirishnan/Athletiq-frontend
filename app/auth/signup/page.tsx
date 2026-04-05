'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SignupForm } from '@/components/auth/signup-form';
import { useAuth } from '@/hooks/use-auth';
import type { SignupSchema } from '@/lib/schemas';

export default function SignupPage() {
  const router = useRouter();
  const { signup, error, isLoading } = useAuth();
  const [userEmail, setUserEmail] = useState<string>('');

  const handleSignup = async (data: SignupSchema) => {
    try {
      const response = await signup(data);
      setUserEmail(response.email);
      // Redirect to OTP verification
      router.push(`/auth/verify-otp?email=${encodeURIComponent(response.email)}&purpose=signup`);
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
              <CardTitle className="text-2xl">Create Account</CardTitle>
              <CardDescription>
                Join Athletiq and start tracking your performance
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <SignupForm
              onSubmit={handleSignup}
              isLoading={isLoading}
              error={error}
            />

            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">Already have an account? </span>
              <Link
                href="/auth/login"
                className="font-medium text-primary hover:underline"
              >
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

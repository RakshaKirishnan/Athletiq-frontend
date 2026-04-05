'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { otpVerifySchema, type OTPVerifySchema } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { AlertCircle } from 'lucide-react';
import { useState } from 'react';

interface OTPVerifyFormProps {
  email: string;
  purpose: 'signup' | 'login' | 'password_reset';
  onSubmit: (data: OTPVerifySchema) => Promise<void>;
  onResendOtp?: () => Promise<void>;
  isLoading?: boolean;
  error?: string | null;
  onOtpSuccess?: () => void;
}

export function OTPVerifyForm({
  email,
  purpose,
  onSubmit,
  onResendOtp,
  isLoading = false,
  error,
  onOtpSuccess,
}: OTPVerifyFormProps) {
  const [resendLoading, setResendLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<OTPVerifySchema>({
    resolver: zodResolver(otpVerifySchema),
    defaultValues: {
      email,
      otp_code: '',
      purpose,
    },
  });

  const handleFormSubmit = async (data: OTPVerifySchema) => {
    try {
      await onSubmit(data);
      reset();
      onOtpSuccess?.();
    } catch (err) {
      // Error is handled by useAuth hook
    }
  };

  const handleResendOtp = async () => {
    if (!onResendOtp || resendCooldown > 0) return;
    
    setResendLoading(true);
    try {
      await onResendOtp();
      // Start cooldown
      setResendCooldown(60);
      const interval = setInterval(() => {
        setResendCooldown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err) {
      // Error is handled by useAuth hook
    } finally {
      setResendLoading(false);
    }
  };

  const isProcessing = isLoading || isSubmitting || resendLoading;

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {error && (
        <div className="flex gap-3 rounded-lg border border-destructive/50 bg-destructive/10 p-4">
          <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
          <div className="text-sm text-destructive">{error}</div>
        </div>
      )}

      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">
          We&apos;ve sent a 6-digit verification code to<br />
          <span className="font-medium text-foreground">{email}</span>
        </p>
      </div>

      {/* OTP Code */}
      <div className="space-y-2">
        <Label htmlFor="otp_code">
          Verification Code <span className="text-destructive">*</span>
        </Label>
        <Input
          id="otp_code"
          type="text"
          placeholder="Enter 6-digit code"
          maxLength={6}
          disabled={isProcessing}
          aria-invalid={!!errors.otp_code}
          {...register('otp_code')}
        />
        {errors.otp_code && (
          <p className="text-sm text-destructive">{errors.otp_code.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isProcessing}
        className="w-full"
        size="lg"
      >
        {isProcessing ? (
          <>
            <Spinner className="mr-2 h-4 w-4" />
            Verifying...
          </>
        ) : (
          'Verify'
        )}
      </Button>

      <div className="flex items-center justify-center gap-2 text-sm">
        <span className="text-muted-foreground">Didn&apos;t receive code?</span>
        <Button
          type="button"
          variant="link"
          disabled={resendCooldown > 0 || resendLoading}
          onClick={handleResendOtp}
          className="p-0 h-auto"
        >
          {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend'}
        </Button>
      </div>
    </form>
  );
}

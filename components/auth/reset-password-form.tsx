'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { resetPasswordSchema, type ResetPasswordSchema } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { AlertCircle } from 'lucide-react';
import { PasswordInput } from '@/components/ui/password-input';

interface ResetPasswordFormProps {
  email: string;
  onSubmit: (data: ResetPasswordSchema) => Promise<void>;
  isLoading?: boolean;
  error?: string | null;
  onSuccess?: () => void;
}

export function ResetPasswordForm({
  email,
  onSubmit,
  isLoading = false,
  error,
  onSuccess,
}: ResetPasswordFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ResetPasswordSchema>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email,
      otp_code: '',
      new_password: '',
      confirm_password: '',
    },
  });

  const handleFormSubmit = async (data: ResetPasswordSchema) => {
    try {
      await onSubmit(data);
      reset();
      onSuccess?.();
    } catch (err) {
      // Error is handled by useAuth hook
    }
  };

  const isProcessing = isLoading || isSubmitting;

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {error && (
        <div className="flex gap-3 rounded-lg border border-destructive/50 bg-destructive/10 p-4">
          <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
          <div className="text-sm text-destructive">{error}</div>
        </div>
      )}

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

      {/* New Password */}
      <div className="space-y-2">
        <Label htmlFor="new_password">
          New Password <span className="text-destructive">*</span>
        </Label>
        <PasswordInput
          id="new_password"
          placeholder="Create a new password (min 8 characters)"
          disabled={isProcessing}
          aria-invalid={!!errors.new_password}
          {...register('new_password')}
        />
        {errors.new_password && (
          <p className="text-sm text-destructive">{errors.new_password.message}</p>
        )}
      </div>

      {/* Confirm Password */}
      <div className="space-y-2">
        <Label htmlFor="confirm_password">
          Confirm Password <span className="text-destructive">*</span>
        </Label>
        <PasswordInput
          id="confirm_password"
          placeholder="Confirm password"
          disabled={isProcessing}
          aria-invalid={!!errors.confirm_password}
          {...register('confirm_password')}
        />
        {errors.confirm_password && (
          <p className="text-sm text-destructive">{errors.confirm_password.message}</p>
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
            Resetting...
          </>
        ) : (
          'Reset Password'
        )}
      </Button>
    </form>
  );
}

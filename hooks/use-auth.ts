'use client';

import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import type {
  SignupSchema,
  LoginSchema,
  OTPVerifySchema,
  OTPResendSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema,
  AuthResponseSchema,
  OTPSentResponseSchema,
} from '@/lib/schemas';

interface UseAuthReturn {
  signup: (data: SignupSchema) => Promise<OTPSentResponseSchema>;
  login: (data: LoginSchema) => Promise<OTPSentResponseSchema>;
  verifyOtp: (data: OTPVerifySchema) => Promise<AuthResponseSchema>;
  resendOtp: (data: OTPResendSchema) => Promise<OTPSentResponseSchema>;
  forgotPassword: (data: ForgotPasswordSchema) => Promise<OTPSentResponseSchema>;
  resetPassword: (data: ResetPasswordSchema) => Promise<OTPSentResponseSchema>;
  setToken: (token: string) => void;
  clearToken: () => void;
  isLoading: boolean;
  error: string | null;
}

export function useAuth(): UseAuthReturn {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signup = useCallback(async (data: SignupSchema) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiClient.post<OTPSentResponseSchema>('/auth/signup', {
        username: data.username,
        email: data.email,
        password: data.password,
      });
      return response;
    } catch (err: any) {
      const errorMsg = typeof err.message === 'string' ? err.message : 'Signup failed';
      setError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(async (data: LoginSchema) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiClient.post<OTPSentResponseSchema>('/auth/login', {
        email: data.email,
        password: data.password,
      });
      return response;
    } catch (err: any) {
      const errorMsg = typeof err.message === 'string' ? err.message : 'Login failed';
      setError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const verifyOtp = useCallback(async (data: OTPVerifySchema) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiClient.post<AuthResponseSchema>('/auth/verify-otp', {
        email: data.email,
        otp_code: data.otp_code,
        purpose: data.purpose,
      });
      // Store token + user info for sidebar display
      setToken(response.access_token);
      if (typeof window !== 'undefined') {
        if (response.username) localStorage.setItem('authUsername', response.username);
        if (response.email)    localStorage.setItem('authEmail', response.email);
      }
      return response;
    } catch (err: any) {
      const errorMsg = typeof err.message === 'string' ? err.message : 'OTP verification failed';
      setError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resendOtp = useCallback(async (data: OTPResendSchema) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiClient.post<OTPSentResponseSchema>('/auth/resend-otp', {
        email: data.email,
        purpose: data.purpose,
      });
      return response;
    } catch (err: any) {
      const errorMsg = typeof err.message === 'string' ? err.message : 'Failed to resend OTP';
      setError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const forgotPassword = useCallback(async (data: ForgotPasswordSchema) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiClient.post<OTPSentResponseSchema>('/auth/forgot-password', {
        email: data.email,
      });
      return response;
    } catch (err: any) {
      const errorMsg = typeof err.message === 'string' ? err.message : 'Failed to send reset email';
      setError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resetPassword = useCallback(async (data: ResetPasswordSchema) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiClient.post<OTPSentResponseSchema>('/auth/reset-password', {
        email: data.email,
        otp_code: data.otp_code,
        new_password: data.new_password,
        confirm_password: data.confirm_password,
      });
      return response;
    } catch (err: any) {
      const errorMsg = typeof err.message === 'string' ? err.message : 'Password reset failed';
      setError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const setToken = useCallback((token: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('authToken', token);
    }
  }, []);

  const clearToken = useCallback(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
    }
    router.push('/auth/login');
  }, [router]);

  return {
    signup,
    login,
    verifyOtp,
    resendOtp,
    forgotPassword,
    resetPassword,
    setToken,
    clearToken,
    isLoading,
    error,
  };
}

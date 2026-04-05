import { z } from 'zod';

// Athlete Schemas
export const athleteSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(255),
  age: z.number().int().min(1).max(150).nullable().optional(),
  sport: z.string().max(100).nullable().optional(),
  position: z.string().max(100).nullable().optional(),
  height: z.number().min(100).max(250).nullable().optional(),
  weight: z.number().min(30).max(250).nullable().optional(),
  team: z.string().max(255).nullable().optional(),
});

export const athleteCreateSchema = z.object({
  name: z.string().min(1, 'Name is required').max(255, 'Name too long'),
  age: z.number().int().min(1, 'Age must be at least 1').max(150, 'Invalid age').nullable().optional(),
  sport: z.string().max(100).nullable().optional(),
  position: z.string().max(100).nullable().optional(),
  height: z.number().min(100, 'Height must be at least 100cm').max(250, 'Height must be at most 250cm').nullable().optional(),
  weight: z.number().min(30, 'Weight must be at least 30kg').max(250, 'Weight must be at most 250kg').nullable().optional(),
  team: z.string().max(255).nullable().optional(),
});

export const athleteUpdateSchema = athleteCreateSchema.partial();

export const athleteListSchema = z.array(athleteSchema);

// Metric Schemas
export const metricTypeSchema = z.enum([
  'speed',
  'stamina',
  'strength',
  'heart_rate',
  'vo2_max',
  'sleep',
  'recovery',
  'fatigue',
]);

export const metricReadingSchema = z.object({
  id: z.string().uuid(),
  athlete_id: z.string().uuid(),
  value: z.number(),
  unit: z.string(),
  notes: z.string().max(500).nullable().optional(),
  recorded_at: z.string(),
});

export const metricCreateSchema = z.object({
  athlete_id: z.string().uuid(),
  value: z.number().positive('Value must be positive'),
  unit: z.string().min(1, 'Unit is required'),
  notes: z.string().max(500).optional(),
});

export const metricListSchema = z.array(metricReadingSchema);

// Training Session Schemas
export const intensityLevelSchema = z.enum(['low', 'medium', 'high']);

export const trainingSessionSchema = z.object({
  id: z.string().uuid(),
  athlete_id: z.string().uuid(),
  workout_name: z.string().max(255),
  intensity_level: intensityLevelSchema,
  duration_minutes: z.number().min(0.5).max(480),
  calories_burned: z.number().nullable().optional(),
  coach_remarks: z.string().max(1000).nullable().optional(),
  completed_at: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const trainingSessionCreateSchema = z.object({
  athlete_id: z.string().uuid(),
  workout_name: z.string().min(1, 'Workout name is required').max(255),
  intensity_level: intensityLevelSchema,
  duration_minutes: z.number().min(0.5, 'Duration must be at least 30 seconds').max(480, 'Duration cannot exceed 8 hours'),
  calories_burned: z.number().min(0).optional(),
  coach_remarks: z.string().max(1000).optional(),
  completed_at: z.string(),
});

export const trainingSessionListSchema = z.array(trainingSessionSchema);

// Analytics Schemas
export const athleteSummarySchema = z.object({
  athlete_id: z.string().uuid(),
  name: z.string(),
  latest_speed: z.number().nullable().optional(),
  latest_stamina: z.number().nullable().optional(),
  latest_strength: z.number().nullable().optional(),
  latest_heart_rate: z.number().nullable().optional(),
  latest_vo2_max: z.number().nullable().optional(),
  latest_sleep: z.number().nullable().optional(),
  latest_recovery: z.number().nullable().optional(),
  latest_fatigue: z.number().nullable().optional(),
  total_training_sessions: z.number(),
  total_training_minutes: z.number(),
});

export const trendDataPointSchema = z.object({
  timestamp: z.string(),
  value: z.number(),
  metric_type: metricTypeSchema,
});

export const trendDataSchema = z.array(trendDataPointSchema);

export const heatmapDataPointSchema = z.object({
  date: z.string(),
  intensity_level: intensityLevelSchema,
  count: z.number(),
});

export const heatmapDataSchema = z.array(heatmapDataPointSchema);

export const metricAverageSchema = z.object({
  metric_type: metricTypeSchema,
  average: z.number(),
  days: z.number(),
});

// Comparison Schemas
export const athleteRadarDataSchema = z.object({
  athlete_id: z.string().uuid(),
  athlete_name: z.string(),
  metrics: z.record(metricTypeSchema, z.number()),
});

export const radarComparisonSchema = z.array(athleteRadarDataSchema);

export const metricComparisonDataSchema = z.object({
  athlete_id: z.string().uuid(),
  athlete_name: z.string(),
  metric_type: metricTypeSchema,
  value: z.number(),
  unit: z.string(),
});

export const metricComparisonSchema = z.array(metricComparisonDataSchema);

// Auth Schemas
export const signupSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters').max(50),
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password is too long'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const otpVerifySchema = z.object({
  email: z.string().email('Invalid email address'),
  otp_code: z.string().min(6, 'OTP must be 6 digits').max(6),
  purpose: z.enum(['signup', 'login', 'password_reset']),
});

export const otpResendSchema = z.object({
  email: z.string().email('Invalid email address'),
  purpose: z.enum(['signup', 'login', 'password_reset']),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export const resetPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
  otp_code: z.string().min(6, 'OTP must be 6 digits').max(6),
  new_password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password is too long'),
  confirm_password: z.string(),
}).refine((data) => data.new_password === data.confirm_password, {
  message: "Passwords don't match",
  path: ["confirm_password"],
});

export const authResponseSchema = z.object({
  user_id: z.string().uuid(),
  username: z.string(),
  email: z.string().email(),
  message: z.string(),
  access_token: z.string(),
  token_type: z.string(),
});

export const otpSentResponseSchema = z.object({
  message: z.string(),
  email: z.string().email(),
});

// Error Schema
export const apiErrorSchema = z.object({
  detail: z.union([
    z.string(),
    z.array(
      z.object({
        loc: z.array(z.string()),
        msg: z.string(),
        type: z.string(),
      })
    ),
  ]),
});

export const deleteResponseSchema = z.object({
  detail: z.string(),
});

// Type exports
export type AthleteSchema = z.infer<typeof athleteSchema>;
export type AthleteCreateSchema = z.infer<typeof athleteCreateSchema>;
export type AthleteUpdateSchema = z.infer<typeof athleteUpdateSchema>;
export type MetricReadingSchema = z.infer<typeof metricReadingSchema>;
export type MetricCreateSchema = z.infer<typeof metricCreateSchema>;
export type TrainingSessionSchema = z.infer<typeof trainingSessionSchema>;
export type TrainingSessionCreateSchema = z.infer<typeof trainingSessionCreateSchema>;
export type AthleteSummarySchema = z.infer<typeof athleteSummarySchema>;
export type TrendDataPointSchema = z.infer<typeof trendDataPointSchema>;
export type HeatmapDataPointSchema = z.infer<typeof heatmapDataPointSchema>;
export type MetricAverageSchema = z.infer<typeof metricAverageSchema>;
export type AthleteRadarDataSchema = z.infer<typeof athleteRadarDataSchema>;
export type MetricComparisonDataSchema = z.infer<typeof metricComparisonDataSchema>;

// Auth Type exports
export type SignupSchema = z.infer<typeof signupSchema>;
export type LoginSchema = z.infer<typeof loginSchema>;
export type OTPVerifySchema = z.infer<typeof otpVerifySchema>;
export type OTPResendSchema = z.infer<typeof otpResendSchema>;
export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>;
export type AuthResponseSchema = z.infer<typeof authResponseSchema>;
export type OTPSentResponseSchema = z.infer<typeof otpSentResponseSchema>;


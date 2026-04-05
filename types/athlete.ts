// Athlete Identity
export interface AthleteIdentity {
  id: string;
  name: string;
}

// Athlete Physical Attributes
export interface AthletePhysical {
  age?: number | null;
  height?: number | null;
  weight?: number | null;
}

// Athlete Sport Info
export interface AthleteSport {
  sport?: string | null;
  position?: string | null;
  team?: string | null;
}

// Complete Athlete Profile
export interface Athlete extends AthleteIdentity, AthletePhysical, AthleteSport {}

// Athlete Create/Update DTOs
export interface AthleteCreateInput {
  name: string;
  age?: number | null;
  sport?: string | null;
  position?: string | null;
  height?: number | null;
  weight?: number | null;
  team?: string | null;
}

export interface AthleteUpdateInput {
  name?: string;
  age?: number | null;
  sport?: string | null;
  position?: string | null;
  height?: number | null;
  weight?: number | null;
  team?: string | null;
}

// Metric Types
export type MetricType =
  | 'speed'
  | 'stamina'
  | 'strength'
  | 'heart_rate'
  | 'vo2_max'
  | 'sleep'
  | 'recovery'
  | 'fatigue';

export const METRIC_TYPES: MetricType[] = [
  'speed',
  'stamina',
  'strength',
  'heart_rate',
  'vo2_max',
  'sleep',
  'recovery',
  'fatigue',
];

// Metric Configuration
export interface MetricConfig {
  label: string;
  unit: string;
  color: string;
  minValue: number;
  maxValue: number;
  icon: string;
}

export const METRIC_CONFIG: Record<MetricType, MetricConfig> = {
  speed: {
    label: 'Speed',
    unit: 'km/h',
    color: 'var(--metric-speed)',
    minValue: 0,
    maxValue: 100,
    icon: 'Zap',
  },
  stamina: {
    label: 'Stamina',
    unit: 'min',
    color: 'var(--metric-stamina)',
    minValue: 0,
    maxValue: 500,
    icon: 'Battery',
  },
  strength: {
    label: 'Strength',
    unit: 'kg',
    color: 'var(--metric-strength)',
    minValue: 0,
    maxValue: 500,
    icon: 'Dumbbell',
  },
  heart_rate: {
    label: 'Heart Rate',
    unit: 'bpm',
    color: 'var(--metric-heart-rate)',
    minValue: 30,
    maxValue: 250,
    icon: 'Heart',
  },
  vo2_max: {
    label: 'VO2 Max',
    unit: 'ml/kg/min',
    color: 'var(--metric-vo2-max)',
    minValue: 10,
    maxValue: 90,
    icon: 'Wind',
  },
  sleep: {
    label: 'Sleep',
    unit: 'hrs',
    color: 'var(--metric-sleep)',
    minValue: 0,
    maxValue: 16,
    icon: 'Moon',
  },
  recovery: {
    label: 'Recovery',
    unit: '%',
    color: 'var(--metric-recovery)',
    minValue: 0,
    maxValue: 100,
    icon: 'RefreshCw',
  },
  fatigue: {
    label: 'Fatigue',
    unit: '%',
    color: 'var(--metric-fatigue)',
    minValue: 0,
    maxValue: 100,
    icon: 'AlertTriangle',
  },
};

// Metric Reading
export interface MetricReading {
  id: string;
  athlete_id: string;
  value: number;
  unit: string;
  notes?: string | null;
  recorded_at: string;
}

// Metric Create Input
export interface MetricCreateInput {
  athlete_id: string;
  value: number;
  unit: string;
  notes?: string;
}

// Training Session Types
export type IntensityLevel = 'low' | 'medium' | 'high';

export interface TrainingSession {
  id: string;
  athlete_id: string;
  workout_name: string;
  intensity_level: IntensityLevel;
  duration_minutes: number;
  calories_burned?: number | null;
  coach_remarks?: string | null;
  completed_at: string;
  created_at: string;
  updated_at: string;
}

export interface TrainingSessionCreateInput {
  athlete_id: string;
  workout_name: string;
  intensity_level: IntensityLevel;
  duration_minutes: number;
  calories_burned?: number;
  coach_remarks?: string;
  completed_at: string;
}

// Analytics Types
export interface AthleteSummary {
  athlete_id: string;
  name: string;
  latest_speed?: number | null;
  latest_stamina?: number | null;
  latest_strength?: number | null;
  latest_heart_rate?: number | null;
  latest_vo2_max?: number | null;
  latest_sleep?: number | null;
  latest_recovery?: number | null;
  latest_fatigue?: number | null;
  total_training_sessions: number;
  total_training_minutes: number;
}

export interface TrendDataPoint {
  timestamp: string;
  value: number;
  metric_type: MetricType;
}

export interface HeatmapDataPoint {
  date: string;
  intensity_level: IntensityLevel;
  count: number;
}

export interface MetricAverage {
  metric_type: MetricType;
  average: number;
  days: number;
}

// Comparison Types
export interface AthleteRadarData {
  athlete_id: string;
  athlete_name: string;
  metrics: Partial<Record<MetricType, number>>;
}

export interface MetricComparisonData {
  athlete_id: string;
  athlete_name: string;
  metric_type: MetricType;
  value: number;
  unit: string;
}

// API Response Types
export interface ApiError {
  detail: string | Array<{ loc: string[]; msg: string; type: string }>;
}

export interface DeleteResponse {
  detail: string;
}

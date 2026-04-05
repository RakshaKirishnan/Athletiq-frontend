import { apiClient } from '@/lib/api-client';
import {
  athleteSchema,
  athleteListSchema,
  athleteSummarySchema,
  trendDataSchema,
  heatmapDataSchema,
  metricAverageSchema,
  deleteResponseSchema,
} from '@/lib/schemas';
import type {
  Athlete,
  AthleteCreateInput,
  AthleteUpdateInput,
  AthleteSummary,
  TrendDataPoint,
  HeatmapDataPoint,
  MetricAverage,
  MetricType,
} from '@/types/athlete';

export const athletesApi = {
  // Get all athletes with pagination
  async list(skip = 0, limit = 50): Promise<Athlete[]> {
    const data = await apiClient.get<Athlete[]>(`/athletes?skip=${skip}&limit=${limit}`);
    return athleteListSchema.parse(data);
  },

  // Get single athlete by ID
  async get(athleteId: string): Promise<Athlete> {
    const data = await apiClient.get<Athlete>(`/athletes/${athleteId}`);
    return athleteSchema.parse(data);
  },

  // Create new athlete
  async create(input: AthleteCreateInput): Promise<Athlete> {
    const data = await apiClient.post<Athlete>('/athletes', input);
    return athleteSchema.parse(data);
  },

  // Update athlete
  async update(athleteId: string, input: AthleteUpdateInput): Promise<Athlete> {
    const data = await apiClient.put<Athlete>(`/athletes/${athleteId}`, input);
    return athleteSchema.parse(data);
  },

  // Delete athlete
  async delete(athleteId: string): Promise<{ detail: string }> {
    const data = await apiClient.delete<{ detail: string }>(`/athletes/${athleteId}`);
    return deleteResponseSchema.parse(data);
  },

  // Get athlete analytics summary
  async getSummary(athleteId: string): Promise<AthleteSummary> {
    const data = await apiClient.get<AthleteSummary>(`/athletes/${athleteId}/analytics/summary`);
    return athleteSummarySchema.parse(data);
  },

  // Get metric trends
  async getTrends(athleteId: string, metricType: MetricType, days = 30): Promise<TrendDataPoint[]> {
    const data = await apiClient.get<TrendDataPoint[]>(
      `/athletes/${athleteId}/analytics/trends/${metricType}?days=${days}`
    );
    return trendDataSchema.parse(data);
  },

  // Get training heatmap
  async getHeatmap(athleteId: string, days = 90): Promise<HeatmapDataPoint[]> {
    const data = await apiClient.get<HeatmapDataPoint[]>(
      `/athletes/${athleteId}/analytics/heatmap?days=${days}`
    );
    return heatmapDataSchema.parse(data);
  },

  // Get metric average
  async getAverage(athleteId: string, metricType: MetricType, days = 7): Promise<MetricAverage> {
    const data = await apiClient.get<MetricAverage>(
      `/athletes/${athleteId}/analytics/average/${metricType}?days=${days}`
    );
    return metricAverageSchema.parse(data);
  },

  // Platform-wide summary (real dashboard stats)
  async getGlobalSummary(): Promise<{
    total_athletes: number;
    total_training_sessions: number;
    sessions_today: number;
    sessions_this_week: number;
    most_active_athlete: string | null;
  }> {
    return apiClient.get('/analytics/global-summary');
  },

  // Bulk athlete summaries (avoids N×8 requests on analytics page)
  async getTeamSummary(): Promise<AthleteSummary[]> {
    const data = await apiClient.get<AthleteSummary[]>('/analytics/team-summary');
    return data;
  },
};

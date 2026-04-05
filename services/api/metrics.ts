import { apiClient } from '@/lib/api-client';
import { metricReadingSchema, metricListSchema } from '@/lib/schemas';
import type { MetricReading, MetricCreateInput, MetricType } from '@/types/athlete';

// Frontend uses underscores (heart_rate, vo2_max) but backend URLs use hyphens (heart-rate, vo2-max)
const METRIC_URL_SEGMENT: Partial<Record<MetricType, string>> = {
  heart_rate: 'heart-rate',
  vo2_max: 'vo2-max',
};

function toUrlSegment(metricType: MetricType): string {
  return METRIC_URL_SEGMENT[metricType] ?? metricType;
}

export const metricsApi = {
  // Get metric history for an athlete
  async list(athleteId: string, metricType: MetricType, limit = 100): Promise<MetricReading[]> {
    const data = await apiClient.get<MetricReading[]>(
      `/athletes/${athleteId}/metrics/${toUrlSegment(metricType)}?limit=${limit}`
    );
    return metricListSchema.parse(data);
  },

  // Get latest metric reading
  async getLatest(athleteId: string, metricType: MetricType): Promise<MetricReading> {
    const data = await apiClient.get<MetricReading>(
      `/athletes/${athleteId}/metrics/${toUrlSegment(metricType)}/latest`
    );
    return metricReadingSchema.parse(data);
  },

  // Record a new metric
  async create(
    athleteId: string,
    metricType: MetricType,
    input: MetricCreateInput
  ): Promise<MetricReading> {
    const data = await apiClient.post<MetricReading>(
      `/athletes/${athleteId}/metrics/${toUrlSegment(metricType)}`,
      input
    );
    return metricReadingSchema.parse(data);
  },
};


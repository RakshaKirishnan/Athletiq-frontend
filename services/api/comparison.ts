import { apiClient } from '@/lib/api-client';
import { radarComparisonSchema, metricComparisonSchema } from '@/lib/schemas';
import type { AthleteRadarData, MetricComparisonData, MetricType } from '@/types/athlete';

export const comparisonApi = {
  // Get radar comparison for multiple athletes
  async getRadar(athleteIds: string[]): Promise<AthleteRadarData[]> {
    const queryParams = athleteIds.map((id) => `athlete_ids=${id}`).join('&');
    const data = await apiClient.get<AthleteRadarData[]>(`/comparison/radar?${queryParams}`);
    return radarComparisonSchema.parse(data);
  },

  // Compare specific metric across athletes
  async compareMetric(
    metricType: MetricType,
    athleteIds: string[]
  ): Promise<MetricComparisonData[]> {
    const queryParams = athleteIds.map((id) => `athlete_ids=${id}`).join('&');
    const data = await apiClient.get<MetricComparisonData[]>(
      `/comparison/metrics/${metricType}?${queryParams}`
    );
    return metricComparisonSchema.parse(data);
  },
};

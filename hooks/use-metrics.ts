import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import { metricsApi } from '@/services/api';
import type { MetricReading, MetricCreateInput, MetricType } from '@/types/athlete';

// Get metric history
export function useMetricHistory(
  athleteId: string | null,
  metricType: MetricType,
  limit = 100
) {
  return useSWR<MetricReading[], Error>(
    athleteId ? ['metric-history', athleteId, metricType, limit] : null,
    () => metricsApi.list(athleteId!, metricType, limit)
  );
}

// Get latest metric
export function useLatestMetric(athleteId: string | null, metricType: MetricType) {
  return useSWR<MetricReading, Error>(
    athleteId ? ['metric-latest', athleteId, metricType] : null,
    () => metricsApi.getLatest(athleteId!, metricType)
  );
}

// Create metric mutation
export function useCreateMetric(athleteId: string, metricType: MetricType) {
  return useSWRMutation(
    ['metric-history', athleteId, metricType],
    async (_key: string[], { arg }: { arg: Omit<MetricCreateInput, 'athlete_id'> }) => {
      return metricsApi.create(athleteId, metricType, {
        ...arg,
        athlete_id: athleteId,
      });
    }
  );
}

import useSWR from 'swr';
import { comparisonApi } from '@/services/api';
import type { AthleteRadarData, MetricComparisonData, MetricType } from '@/types/athlete';

// Get radar comparison
export function useRadarComparison(athleteIds: string[]) {
  const hasValidIds = athleteIds.length >= 2;
  
  return useSWR<AthleteRadarData[], Error>(
    hasValidIds ? ['radar-comparison', ...athleteIds.sort()] : null,
    () => comparisonApi.getRadar(athleteIds)
  );
}

// Get metric comparison
export function useMetricComparison(metricType: MetricType, athleteIds: string[]) {
  const hasValidIds = athleteIds.length >= 2;
  
  return useSWR<MetricComparisonData[], Error>(
    hasValidIds ? ['metric-comparison', metricType, ...athleteIds.sort()] : null,
    () => comparisonApi.compareMetric(metricType, athleteIds)
  );
}

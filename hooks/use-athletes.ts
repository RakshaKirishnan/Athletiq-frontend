import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import { athletesApi } from '@/services/api';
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

// List all athletes
export function useAthletes(skip = 0, limit = 50) {
  return useSWR<Athlete[], Error>(
    ['athletes', skip, limit],
    () => athletesApi.list(skip, limit)
  );
}

// Get single athlete
export function useAthlete(athleteId: string | null) {
  return useSWR<Athlete, Error>(
    athleteId ? ['athlete', athleteId] : null,
    () => athletesApi.get(athleteId!)
  );
}

// Get athlete summary
export function useAthleteSummary(athleteId: string | null) {
  return useSWR<AthleteSummary, Error>(
    athleteId ? ['athlete-summary', athleteId] : null,
    () => athletesApi.getSummary(athleteId!)
  );
}

// Get metric trends
export function useMetricTrends(
  athleteId: string | null,
  metricType: MetricType,
  days = 30
) {
  return useSWR<TrendDataPoint[], Error>(
    athleteId ? ['metric-trends', athleteId, metricType, days] : null,
    () => athletesApi.getTrends(athleteId!, metricType, days)
  );
}

// Get training heatmap
export function useTrainingHeatmap(athleteId: string | null, days = 90) {
  return useSWR<HeatmapDataPoint[], Error>(
    athleteId ? ['training-heatmap', athleteId, days] : null,
    () => athletesApi.getHeatmap(athleteId!, days)
  );
}

// Get metric average
export function useMetricAverage(
  athleteId: string | null,
  metricType: MetricType,
  days = 7
) {
  return useSWR<MetricAverage, Error>(
    athleteId ? ['metric-average', athleteId, metricType, days] : null,
    () => athletesApi.getAverage(athleteId!, metricType, days)
  );
}

// Create athlete mutation
export function useCreateAthlete() {
  return useSWRMutation(
    'athletes',
    async (_key: string, { arg }: { arg: AthleteCreateInput }) => {
      return athletesApi.create(arg);
    }
  );
}

// Update athlete mutation
export function useUpdateAthlete(athleteId: string) {
  return useSWRMutation(
    ['athlete', athleteId],
    async (_key: string[], { arg }: { arg: AthleteUpdateInput }) => {
      return athletesApi.update(athleteId, arg);
    }
  );
}

// Delete athlete mutation
export function useDeleteAthlete() {
  return useSWRMutation(
    'athletes',
    async (_key: string, { arg }: { arg: string }) => {
      return athletesApi.delete(arg);
    }
  );
}

// Platform-wide global summary (real dashboard stats)
export function useGlobalSummary() {
  return useSWR(
    'global-summary',
    () => athletesApi.getGlobalSummary()
  );
}

// Bulk team summaries (analytics page)
export function useTeamSummary() {
  return useSWR<AthleteSummary[], Error>(
    'team-summary',
    () => athletesApi.getTeamSummary()
  );
}

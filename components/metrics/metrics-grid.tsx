'use client';

import { MetricTile } from './metric-tile';
import { SkeletonCard } from '@/components/ui/skeleton-card';
import { METRIC_TYPES, type MetricType, type AthleteSummary } from '@/types/athlete';

interface MetricsGridProps {
  athleteId: string;
  summary: AthleteSummary | undefined;
  isLoading: boolean;
  sparklineData?: Record<MetricType, number[]>;
}

const metricKeyMap: Record<MetricType, keyof AthleteSummary> = {
  speed: 'latest_speed',
  stamina: 'latest_stamina',
  strength: 'latest_strength',
  heart_rate: 'latest_heart_rate',
  vo2_max: 'latest_vo2_max',
  sleep: 'latest_sleep',
  recovery: 'latest_recovery',
  fatigue: 'latest_fatigue',
};

export function MetricsGrid({
  athleteId,
  summary,
  isLoading,
  sparklineData,
}: MetricsGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {METRIC_TYPES.map((metricType) => {
        const key = metricKeyMap[metricType];
        const value = summary ? (summary[key] as number | null | undefined) : undefined;

        return (
          <MetricTile
            key={metricType}
            athleteId={athleteId}
            metricType={metricType}
            value={value}
            sparklineData={sparklineData?.[metricType]}
          />
        );
      })}
    </div>
  );
}

'use client';

import { useState, use, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useMetricTrends, useMetricAverage, useAthlete } from '@/hooks/use-athletes';
import { useMetricHistory } from '@/hooks/use-metrics';
import { MetricAreaChart } from '@/components/charts/metric-area-chart';
import { MetricHistoryTable } from '@/components/metrics/metric-history-table';
import { DayRangeSelector } from '@/components/metrics/day-range-selector';
import { StatCard } from '@/components/ui/stat-card';
import { SkeletonCard, SkeletonChart, SkeletonTable } from '@/components/ui/skeleton-card';
import { ErrorCard } from '@/components/ui/error-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { METRIC_CONFIG, type MetricType } from '@/types/athlete';

export default function MetricDeepDivePage({
  params,
}: {
  params: Promise<{ id: string; metric: string }>;
}) {
  const { id, metric } = use(params);
  const metricType = metric as MetricType;
  const [days, setDays] = useState(30);

  const config = METRIC_CONFIG[metricType];
  
  const { data: athlete, isLoading: athleteLoading } = useAthlete(id);
  const { data: trends, isLoading: trendsLoading, error: trendsError, mutate: mutateTrends } = useMetricTrends(id, metricType, days);
  const { data: average, isLoading: averageLoading } = useMetricAverage(id, metricType, 7);
  const { data: history, isLoading: historyLoading } = useMetricHistory(id, metricType, 100);

  const stats = useMemo(() => {
    if (!trends || trends.length === 0) return null;

    const values = trends.map((t) => t.value);
    return {
      latest: values[values.length - 1],
      min: Math.min(...values),
      max: Math.max(...values),
      avg: values.reduce((a, b) => a + b, 0) / values.length,
    };
  }, [trends]);

  if (trendsError) {
    return (
      <div className="p-6 lg:p-8">
        <Link href={`/athletes/${id}`}>
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>
        <ErrorCard message={trendsError.message} onRetry={() => mutateTrends()} />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Back Button */}
      <Link href={`/athletes/${id}`}>
        <Button variant="ghost" size="sm" className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {athleteLoading ? 'Back' : `Back to ${athlete?.name}`}
        </Button>
      </Link>

      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <h1
            className="text-2xl font-semibold"
            style={{ color: config.color }}
          >
            {config.label}
          </h1>
          <Badge variant="secondary">{config.unit}</Badge>
        </div>
        <DayRangeSelector value={days} onChange={setDays} />
      </div>

      {/* Main Chart */}
      <section className="mb-8 rounded-xl border border-border bg-card p-6">
        <h2 className="mb-4 text-lg font-semibold text-foreground">Trend Analysis</h2>
        {trendsLoading ? (
          <div className="h-80 animate-pulse rounded-lg bg-muted" />
        ) : (
          <MetricAreaChart
            data={trends || []}
            metricType={metricType}
            average={average?.average}
          />
        )}
      </section>

      {/* Stats Row */}
      <section className="mb-8">
        <h2 className="mb-4 text-lg font-semibold text-foreground">Statistics</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {trendsLoading || !stats ? (
            Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          ) : (
            <>
              <StatCard
                label="Latest"
                value={stats.latest.toFixed(1)}
                unit={config.unit}
                color={config.color}
              />
              <StatCard
                label={`${days}D Average`}
                value={stats.avg.toFixed(1)}
                unit={config.unit}
              />
              <StatCard
                label="Min"
                value={stats.min.toFixed(1)}
                unit={config.unit}
              />
              <StatCard
                label="Max"
                value={stats.max.toFixed(1)}
                unit={config.unit}
              />
            </>
          )}
        </div>
      </section>

      {/* Rolling Average */}
      {!averageLoading && average && (
        <section className="mb-8">
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="mb-2 text-lg font-semibold text-foreground">7-Day Rolling Average</h2>
            <div className="flex items-baseline gap-2">
              <span
                className="text-3xl font-bold"
                style={{ color: config.color }}
              >
                {average.average.toFixed(1)}
              </span>
              <span className="text-lg text-muted-foreground">{config.unit}</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Calculated from the last {average.days} days of data
            </p>
          </div>
        </section>
      )}

      {/* History Table */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-foreground">Metric History</h2>
        {historyLoading ? (
          <SkeletonTable rows={5} />
        ) : (
          <MetricHistoryTable data={history || []} />
        )}
      </section>
    </div>
  );
}

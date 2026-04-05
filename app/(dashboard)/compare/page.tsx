'use client';

import { useState } from 'react';
import { useAthletes } from '@/hooks/use-athletes';
import { useRadarComparison, useMetricComparison } from '@/hooks/use-comparison';
import { PageHeader } from '@/components/layout/page-header';
import { AthleteSelector } from '@/components/comparison/athlete-selector';
import { ComparisonRadarChart } from '@/components/charts/comparison-radar-chart';
import { ComparisonTable } from '@/components/comparison/comparison-table';
import { MetricBarChart } from '@/components/charts/metric-bar-chart';
import { SkeletonChart, SkeletonTable } from '@/components/ui/skeleton-card';
import { ErrorCard } from '@/components/ui/error-card';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { METRIC_CONFIG, type MetricType } from '@/types/athlete';
import Link from 'next/link';

export default function ComparePage() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedMetric, setSelectedMetric] = useState<MetricType | null>(null);

  const { data: athletes, isLoading: athletesLoading, error: athletesError } = useAthletes();
  const {
    data: radarData,
    isLoading: radarLoading,
    error: radarError,
    mutate: mutateRadar,
  } = useRadarComparison(selectedIds);
  const {
    data: metricComparisonData,
    isLoading: metricLoading,
  } = useMetricComparison(selectedMetric || 'speed', selectedIds);

  const handleMetricClick = (metricType: string) => {
    setSelectedMetric(metricType as MetricType);
  };

  if (athletesError) {
    return (
      <div className="p-6 lg:p-8">
        <PageHeader title="Compare Athletes" className="mb-8" />
        <ErrorCard message={athletesError.message} />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8">
      <PageHeader
        title="Compare Athletes"
        description="Compare performance metrics across multiple athletes"
        className="mb-8"
      />

      {/* Athlete Selector */}
      <section className="mb-8 rounded-xl border border-border bg-card p-6">
        <h2 className="mb-4 text-lg font-semibold text-foreground">Select Athletes</h2>
        {athletesLoading ? (
          <div className="flex gap-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-8 w-24 animate-pulse rounded-full bg-muted" />
            ))}
          </div>
        ) : !athletes || athletes.length < 2 ? (
          <EmptyState
            variant="athletes"
            title="Not enough athletes"
            description="You need at least 2 athletes to compare performance."
            action={
              <Link href="/athletes">
                <Button>Add Athletes</Button>
              </Link>
            }
          />
        ) : (
          <AthleteSelector
            athletes={athletes}
            selectedIds={selectedIds}
            onChange={setSelectedIds}
            maxSelection={5}
          />
        )}
      </section>

      {selectedIds.length >= 2 && (
        <>
          {/* Radar Chart */}
          <section className="mb-8">
            {radarError ? (
              <ErrorCard message={radarError.message} onRetry={() => mutateRadar()} />
            ) : radarLoading ? (
              <SkeletonChart />
            ) : (
              <ComparisonRadarChart data={radarData || []} />
            )}
          </section>

          {/* Comparison Table */}
          <section className="mb-8">
            <h2 className="mb-4 text-lg font-semibold text-foreground">
              Detailed Comparison
            </h2>
            {radarLoading ? (
              <SkeletonTable rows={8} />
            ) : (
              <ComparisonTable
                data={radarData || []}
                onMetricClick={handleMetricClick}
              />
            )}
          </section>

          {/* Metric Deep Dive */}
          {selectedMetric && (
            <section className="mb-8">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">
                  {METRIC_CONFIG[selectedMetric].label} Deep Dive
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedMetric(null)}
                >
                  Clear
                </Button>
              </div>
              {metricLoading ? (
                <SkeletonChart />
              ) : (
                <MetricBarChart
                  data={metricComparisonData || []}
                  metricType={selectedMetric}
                />
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
}

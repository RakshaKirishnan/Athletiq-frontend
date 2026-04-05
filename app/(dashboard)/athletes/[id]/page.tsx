'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { useSWRConfig } from 'swr';
import { toast } from 'sonner';
import { ArrowLeft, Dumbbell, Clock } from 'lucide-react';
import Link from 'next/link';
import { useAthlete, useAthleteSummary, useUpdateAthlete, useDeleteAthlete } from '@/hooks/use-athletes';
import { metricsApi } from '@/services/api';
import { PageHeader } from '@/components/layout/page-header';
import { AthleteHeader } from '@/components/athletes/athlete-header';
import { AthleteForm } from '@/components/athletes/athlete-form';
import { MetricsGrid } from '@/components/metrics/metrics-grid';
import { LogMetricForm } from '@/components/metrics/log-metric-form';
import { StatCard } from '@/components/ui/stat-card';
import { SkeletonCard } from '@/components/ui/skeleton-card';
import { ErrorCard } from '@/components/ui/error-card';
import { Button } from '@/components/ui/button';
import type { AthleteCreateSchema } from '@/lib/schemas';
import type { MetricType } from '@/types/athlete';
import { AthleteRadarChart } from '@/components/charts/athlete-radar-chart';

export default function AthleteDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [isEditOpen, setIsEditOpen] = useState(false);

  const { data: athlete, isLoading: athleteLoading, error: athleteError, mutate: mutateAthlete } = useAthlete(id);
  const { data: summary, isLoading: summaryLoading, mutate: mutateSummary } = useAthleteSummary(id);
  const { trigger: updateAthlete, isMutating: isUpdating } = useUpdateAthlete(id);
  const { trigger: deleteAthlete, isMutating: isDeleting } = useDeleteAthlete();
  const { mutate: globalMutate } = useSWRConfig();
  const [isCreatingMetric, setIsCreatingMetric] = useState(false);

  const handleUpdateAthlete = async (data: AthleteCreateSchema) => {
    try {
      await updateAthlete(data);
      await mutateAthlete();
      setIsEditOpen(false);
      toast.success('Athlete updated successfully');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update athlete';
      toast.error(errorMessage);
    }
  };

  const handleDeleteAthlete = async () => {
    try {
      await deleteAthlete(id);
      await globalMutate(['athletes']);
      toast.success('Athlete deleted successfully');
      router.push('/athletes');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete athlete';
      toast.error(errorMessage);
    }
  };

  const handleLogMetric = async (metricType: MetricType, data: { value: number; unit: string; notes?: string }) => {
    setIsCreatingMetric(true);
    try {
      // Call the specific metric endpoint directly — avoids stale hook closure from selectedMetricType state
      await metricsApi.create(id, metricType, { ...data, athlete_id: id });
      // Revalidate both the metric history list and the athlete summary
      await Promise.all([
        globalMutate(['metric-history', id, metricType]),
        globalMutate(['metric-latest', id, metricType]),
        mutateSummary(),
      ]);
      toast.success(`${metricType.replace('_', ' ')} logged successfully`);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to log metric';
      toast.error(errorMessage);
    } finally {
      setIsCreatingMetric(false);
    }
  };

  if (athleteError) {
    return (
      <div className="p-6 lg:p-8">
        <Link href="/athletes">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Athletes
          </Button>
        </Link>
        <ErrorCard message={athleteError.message} onRetry={() => mutateAthlete()} />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Back Button */}
      <Link href="/athletes">
        <Button variant="ghost" size="sm" className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Athletes
        </Button>
      </Link>

      {/* Athlete Header */}
      {athleteLoading || !athlete ? (
        <SkeletonCard className="mb-8" />
      ) : (
        <div className="mb-8">
          <AthleteHeader
            athlete={athlete}
            onEdit={() => setIsEditOpen(true)}
            onDelete={handleDeleteAthlete}
            isDeleting={isDeleting}
          />
        </div>
      )}

      {/* Metrics Grid — directly below the name card */}
      <section className="mb-8">
        <h2 className="mb-4 text-lg font-semibold text-foreground">Performance Metrics</h2>
        <MetricsGrid
          athleteId={id}
          summary={summary}
          isLoading={summaryLoading}
        />
      </section>

      {/* Performance Radar — below the metrics grid */}
      {!summaryLoading && summary && (
        <section className="mb-8">
          <AthleteRadarChart summary={summary} />
        </section>
      )}

      {/* Training Stats */}
      <section className="mb-8">
        <h2 className="mb-4 text-lg font-semibold text-foreground">Training Overview</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {summaryLoading ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : (
            <>
              <StatCard
                label="Total Sessions"
                value={summary?.total_training_sessions || 0}
                icon={<Dumbbell className="h-5 w-5" />}
                color="var(--metric-strength)"
              />
              <StatCard
                label="Total Training Time"
                value={Math.round((summary?.total_training_minutes || 0) / 60)}
                unit="hrs"
                icon={<Clock className="h-5 w-5" />}
                color="var(--metric-stamina)"
              />
            </>
          )}
        </div>
      </section>

      {/* Log Metric Form */}
      <section className="mb-8">
        <LogMetricForm onSubmit={handleLogMetric} isLoading={isCreatingMetric} />
      </section>

      {/* Edit Form */}
      {athlete && (
        <AthleteForm
          open={isEditOpen}
          onOpenChange={setIsEditOpen}
          onSubmit={handleUpdateAthlete}
          defaultValues={athlete}
          isLoading={isUpdating}
          mode="edit"
        />
      )}
    </div>
  );
}

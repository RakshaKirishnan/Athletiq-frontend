'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { ArrowLeft, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { useSWRConfig } from 'swr';
import { useAthlete, useTrainingHeatmap } from '@/hooks/use-athletes';
import { useTrainingSessions, useCreateTrainingSession } from '@/hooks/use-training';
import { TrainingHeatmap } from '@/components/charts/training-heatmap';
import { IntensityDonutChart } from '@/components/charts/intensity-donut-chart';
import { SessionCard } from '@/components/training/session-card';
import { SessionForm } from '@/components/training/session-form';
import { PageHeader } from '@/components/layout/page-header';
import { SkeletonCard } from '@/components/ui/skeleton-card';
import { ErrorCard } from '@/components/ui/error-card';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import type { z } from 'zod';
import type { trainingSessionCreateSchema } from '@/lib/schemas';

type SessionFormData = Omit<z.infer<typeof trainingSessionCreateSchema>, 'athlete_id'>;

export default function TrainingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { mutate: globalMutate } = useSWRConfig();

  const { data: athlete, isLoading: athleteLoading } = useAthlete(id);
  const {
    data: sessions,
    isLoading: sessionsLoading,
    error: sessionsError,
    mutate: mutateSessions,
  } = useTrainingSessions(id);
  const { data: heatmap, isLoading: heatmapLoading } = useTrainingHeatmap(id, 90);
  const { trigger: createSession, isMutating } = useCreateTrainingSession(id);

  const handleCreateSession = async (data: SessionFormData) => {
    try {
      await createSession(data);
      // Revalidate all cached training-session keys for this athlete
      // (covers any skip/limit variant currently in SWR cache)
      await globalMutate(
        (key: unknown) =>
          Array.isArray(key) &&
          key[0] === 'training-sessions' &&
          key[1] === id
      );
      setIsFormOpen(false);
      toast.success('Training session logged successfully');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to log session';
      toast.error(errorMessage);
    }
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Back Button */}
      <Link href={`/athletes/${id}`}>
        <Button variant="ghost" size="sm" className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {athleteLoading ? 'Back' : `Back to ${athlete?.name}`}
        </Button>
      </Link>

      <PageHeader
        title="Training Sessions"
        description={athlete ? `Training history for ${athlete.name}` : 'Loading...'}
        action={
          <Button onClick={() => setIsFormOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Log Session
          </Button>
        }
        className="mb-8"
      />

      {/* Charts row: Heatmap + Intensity Donut */}
      <section className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div>
          {heatmapLoading ? (
            <div className="h-40 animate-pulse rounded-xl bg-card" />
          ) : (
            <TrainingHeatmap data={heatmap || []} days={90} />
          )}
        </div>
        <div>
          {sessions && sessions.length > 0 && (
            <IntensityDonutChart sessions={sessions} />
          )}
        </div>
      </section>

      {/* Sessions List */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-foreground">Session History</h2>
        
        {sessionsError ? (
          <ErrorCard message={sessionsError.message} onRetry={() => mutateSessions()} />
        ) : sessionsLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : !sessions || sessions.length === 0 ? (
          <EmptyState
            variant="training"
            title="No training sessions"
            description="Start logging workouts to track training patterns and progress."
            action={
              <Button onClick={() => setIsFormOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Log First Session
              </Button>
            }
          />
        ) : (
          <div className="space-y-4">
            {sessions.map((session) => (
              <SessionCard key={session.id} session={session} />
            ))}
          </div>
        )}
      </section>

      {/* Form */}
      <SessionForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSubmit={handleCreateSession}
        isLoading={isMutating}
      />
    </div>
  );
}

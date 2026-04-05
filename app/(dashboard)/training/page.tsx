'use client';

import { useAthletes } from '@/hooks/use-athletes';
import { PageHeader } from '@/components/layout/page-header';
import { SkeletonAthleteCard } from '@/components/ui/skeleton-card';
import { ErrorCard } from '@/components/ui/error-card';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { Dumbbell, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function TrainingOverviewPage() {
  const { data: athletes, isLoading, error, mutate } = useAthletes();

  return (
    <div className="p-6 lg:p-8">
      <PageHeader
        title="Training"
        description="View and log training sessions for your athletes"
        className="mb-8"
      />

      {error ? (
        <ErrorCard message={error.message} onRetry={() => mutate()} />
      ) : isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonAthleteCard key={i} />
          ))}
        </div>
      ) : !athletes || athletes.length === 0 ? (
        <EmptyState
          variant="training"
          title="No athletes to train"
          description="Add athletes first to start logging training sessions."
          action={
            <Link href="/athletes">
              <Button>Go to Athletes</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {athletes.map((athlete) => (
            <Link
              key={athlete.id}
              href={`/athletes/${athlete.id}/training`}
              className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Dumbbell className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {athlete.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {athlete.sport || 'No sport'}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

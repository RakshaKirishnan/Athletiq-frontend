'use client';

import { useAthletes, useGlobalSummary } from '@/hooks/use-athletes';
import { PageHeader } from '@/components/layout/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { SkeletonCard } from '@/components/ui/skeleton-card';
import { ErrorCard } from '@/components/ui/error-card';
import { AthleteCard } from '@/components/athletes/athlete-card';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { Users, Dumbbell, CalendarDays, TrendingUp, Plus } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { data: athletes, isLoading: athletesLoading, error, mutate } = useAthletes(0, 6);
  const { data: globalSummary, isLoading: summaryLoading } = useGlobalSummary();

  const isLoading = athletesLoading || summaryLoading;

  if (error) {
    return (
      <div className="p-6 lg:p-8">
        <PageHeader title="Dashboard" className="mb-8" />
        <ErrorCard message={error.message} onRetry={() => mutate()} />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8">
      <PageHeader
        title="Dashboard"
        description="Overview of your athlete performance tracking"
        className="mb-8"
      />

      {/* Stats Overview — all real data */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          <>
            <StatCard
              label="Total Athletes"
              value={globalSummary?.total_athletes ?? athletes?.length ?? 0}
              icon={<Users className="h-5 w-5" />}
              color="var(--primary)"
            />
            <StatCard
              label="Sessions This Week"
              value={globalSummary?.sessions_this_week ?? 0}
              icon={<TrendingUp className="h-5 w-5" />}
              color="var(--metric-stamina)"
            />
            <StatCard
              label="Total Sessions"
              value={globalSummary?.total_training_sessions ?? 0}
              icon={<Dumbbell className="h-5 w-5" />}
              color="var(--metric-strength)"
            />
            <StatCard
              label="Sessions Today"
              value={globalSummary?.sessions_today ?? 0}
              icon={<CalendarDays className="h-5 w-5" />}
              color="var(--metric-vo2-max)"
            />
          </>
        )}
      </div>

      {/* Recent Athletes */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Recent Athletes</h2>
          <Link href="/athletes">
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </Link>
        </div>

        {athletesLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : athletes && athletes.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {athletes.slice(0, 6).map((athlete) => (
              <AthleteCard key={athlete.id} athlete={athlete} />
            ))}
          </div>
        ) : (
          <EmptyState
            variant="athletes"
            title="No athletes yet"
            description="Add your first athlete to start tracking performance"
            action={
              <Link href="/athletes">
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Athlete
                </Button>
              </Link>
            }
          />
        )}
      </div>
    </div>
  );
}

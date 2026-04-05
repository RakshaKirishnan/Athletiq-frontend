'use client';

import { useTeamSummary, useGlobalSummary, useAthletes } from '@/hooks/use-athletes';
import { PageHeader } from '@/components/layout/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { SkeletonCard, SkeletonAthleteCard } from '@/components/ui/skeleton-card';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { METRIC_CONFIG } from '@/types/athlete';
import { Users, Activity, Dumbbell, BarChart3, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AnalyticsPage() {
  const { data: teamSummary, isLoading: teamLoading } = useTeamSummary();
  const { data: globalSummary, isLoading: globalLoading } = useGlobalSummary();
  // Fallback: if team-summary endpoint isn't available yet, use basic athlete list
  const { data: fallbackAthletes, isLoading: fallbackLoading } = useAthletes();

  const isLoading = teamLoading || globalLoading;
  // Normalise: prefer team summary (has metrics), fall back to basic list
  const displayAthletes = teamSummary ?? (fallbackAthletes?.map(a => ({
    athlete_id: a.id,
    name: a.name,
    latest_speed: null,
    latest_stamina: null,
    latest_strength: null,
    latest_heart_rate: null,
    latest_vo2_max: null,
    latest_sleep: null,
    latest_recovery: null,
    latest_fatigue: null,
    total_training_sessions: 0,
  })) ?? []);


  return (
    <div className="p-6 lg:p-8">
      <PageHeader
        title="Analytics"
        description="Performance insights and team analytics"
        className="mb-8"
      />

      <>
          {/* Overview Stats — real data */}
          <section className="mb-8">
            <h2 className="mb-4 text-lg font-semibold text-foreground">Overview</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {isLoading ? (
                Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
              ) : (
                <>
                  <StatCard
                    label="Total Athletes"
                    value={globalSummary?.total_athletes ?? displayAthletes.length}
                    icon={<Users className="h-5 w-5" />}
                    color="var(--primary)"
                  />
                  <StatCard
                    label="Sessions This Week"
                    value={globalSummary?.sessions_this_week ?? 0}
                    icon={<Activity className="h-5 w-5" />}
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
                    icon={<BarChart3 className="h-5 w-5" />}
                    color="var(--metric-vo2-max)"
                  />
                </>
              )}
            </div>
          </section>

          {/* Athlete cards with real metric data */}
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">Athlete Analytics</h2>
              <Link href="/compare">
                <Button variant="outline" size="sm">
                  Compare Athletes
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            {teamLoading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <SkeletonAthleteCard key={i} />
                ))}
              </div>
            ) : !displayAthletes || displayAthletes.length === 0 ? (
              <EmptyState
                variant="metrics"
                title="No analytics data"
                description="Add athletes and log metrics to see performance analytics."
                action={
                  <Link href="/athletes">
                    <Button>Add Athletes</Button>
                  </Link>
                }
              />
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {displayAthletes.map((athlete) => {
                  const metrics = [
                    { key: 'speed', value: athlete.latest_speed, config: METRIC_CONFIG.speed },
                    { key: 'stamina', value: athlete.latest_stamina, config: METRIC_CONFIG.stamina },
                    { key: 'recovery', value: athlete.latest_recovery, config: METRIC_CONFIG.recovery },
                  ];
                  return (
                    <Link
                      key={athlete.athlete_id}
                      href={`/athletes/${athlete.athlete_id}`}
                      className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {athlete.name}
                        </h3>
                        <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <p className="text-xs text-muted-foreground mb-3">
                        {athlete.total_training_sessions} session{athlete.total_training_sessions !== 1 ? 's' : ''} logged
                      </p>
                      <div className="flex gap-2">
                        {metrics.map(({ key, value, config }) => (
                          <div key={key} className="flex-1 rounded-lg bg-muted/50 p-2 text-center">
                            <p className="text-xs text-muted-foreground">{config.label}</p>
                            <p
                              className="font-semibold text-sm"
                              style={{ color: value != null ? config.color : undefined }}
                            >
                              {value != null ? `${value.toFixed(1)}` : '—'}
                            </p>
                          </div>
                        ))}
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </section>

          {/* Info Card */}
          <section>
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Getting Started with Analytics
              </h3>
              <p className="text-muted-foreground mb-4">
                Log metrics for your athletes to see real performance data. Use the compare view
                to benchmark athletes side-by-side on any metric.
              </p>
              <div className="flex gap-3">
                <Link href="/athletes">
                  <Button>Manage Athletes</Button>
                </Link>
                <Link href="/compare">
                  <Button variant="outline">Compare Performance</Button>
                </Link>
              </div>
            </div>
          </section>
        </>
    </div>
  );
}

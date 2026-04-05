'use client';

import { AthleteCard } from './athlete-card';
import { SkeletonAthleteCard } from '@/components/ui/skeleton-card';
import { EmptyState } from '@/components/ui/empty-state';
import { ErrorCard } from '@/components/ui/error-card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import type { Athlete } from '@/types/athlete';

interface AthletesGridProps {
  athletes: Athlete[] | undefined;
  isLoading: boolean;
  error: Error | undefined;
  onRetry: () => void;
  onCreateClick: () => void;
  searchQuery?: string;
}

export function AthletesGrid({
  athletes,
  isLoading,
  error,
  onRetry,
  onCreateClick,
  searchQuery = '',
}: AthletesGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonAthleteCard key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return <ErrorCard message={error.message} onRetry={onRetry} />;
  }

  const filteredAthletes = athletes?.filter((athlete) => {
    const query = searchQuery.toLowerCase();
    return (
      athlete.name.toLowerCase().includes(query) ||
      athlete.sport?.toLowerCase().includes(query) ||
      athlete.team?.toLowerCase().includes(query) ||
      athlete.position?.toLowerCase().includes(query)
    );
  });

  if (!filteredAthletes || filteredAthletes.length === 0) {
    if (searchQuery) {
      return (
        <EmptyState
          variant="athletes"
          title="No athletes found"
          description={`No athletes match "${searchQuery}". Try a different search term.`}
        />
      );
    }

    return (
      <EmptyState
        variant="athletes"
        title="No athletes yet"
        description="Get started by adding your first athlete to begin tracking performance metrics."
        action={
          <Button onClick={onCreateClick}>
            <Plus className="mr-2 h-4 w-4" />
            Add First Athlete
          </Button>
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {filteredAthletes.map((athlete) => (
        <AthleteCard key={athlete.id} athlete={athlete} />
      ))}
    </div>
  );
}

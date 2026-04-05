'use client';

import { useState } from 'react';
import { useAthletes, useCreateAthlete } from '@/hooks/use-athletes';
import { useSWRConfig } from 'swr';
import { toast } from 'sonner';
import { Plus, Search } from 'lucide-react';
import { PageHeader } from '@/components/layout/page-header';
import { AthletesGrid } from '@/components/athletes/athletes-grid';
import { AthleteForm } from '@/components/athletes/athlete-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { AthleteCreateSchema } from '@/lib/schemas';

export default function AthletesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  const { data: athletes, isLoading, error, mutate } = useAthletes();
  const { trigger: createAthlete, isMutating } = useCreateAthlete();
  const { mutate: globalMutate } = useSWRConfig();

  const handleCreateAthlete = async (data: AthleteCreateSchema) => {
    try {
      await createAthlete(data);
      await mutate();
      setIsFormOpen(false);
      toast.success('Athlete created successfully');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create athlete';
      toast.error(errorMessage);
    }
  };

  return (
    <div className="p-6 pr-14 lg:p-8 lg:pr-14">
      <PageHeader
        title="Athletes"
        description="Manage your athlete roster and track their performance"
        action={
          <Button onClick={() => setIsFormOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            New Athlete
          </Button>
        }
        className="mb-8"
      />

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, sport, team..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Athletes Grid */}
      <AthletesGrid
        athletes={athletes}
        isLoading={isLoading}
        error={error}
        onRetry={() => mutate()}
        onCreateClick={() => setIsFormOpen(true)}
        searchQuery={searchQuery}
      />

      {/* Create Form */}
      <AthleteForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSubmit={handleCreateAthlete}
        isLoading={isMutating}
        mode="create"
      />
    </div>
  );
}

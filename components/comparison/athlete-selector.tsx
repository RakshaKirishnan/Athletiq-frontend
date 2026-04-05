'use client';

import { X, Plus, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import type { Athlete } from '@/types/athlete';
import { useState } from 'react';

interface AthleteSelectorProps {
  athletes: Athlete[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  maxSelection?: number;
}

const selectorColors = [
  'bg-chart-1/20 text-chart-1 border-chart-1/30',
  'bg-chart-2/20 text-chart-2 border-chart-2/30',
  'bg-chart-3/20 text-chart-3 border-chart-3/30',
  'bg-chart-4/20 text-chart-4 border-chart-4/30',
  'bg-chart-5/20 text-chart-5 border-chart-5/30',
];

export function AthleteSelector({
  athletes,
  selectedIds,
  onChange,
  maxSelection = 5,
}: AthleteSelectorProps) {
  const [open, setOpen] = useState(false);

  const selectedAthletes = athletes.filter((a) => selectedIds.includes(a.id));
  const availableAthletes = athletes.filter((a) => !selectedIds.includes(a.id));

  const handleSelect = (athleteId: string) => {
    if (selectedIds.length < maxSelection) {
      onChange([...selectedIds, athleteId]);
    }
    setOpen(false);
  };

  const handleRemove = (athleteId: string) => {
    onChange(selectedIds.filter((id) => id !== athleteId));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {selectedAthletes.map((athlete, index) => (
          <Badge
            key={athlete.id}
            variant="outline"
            className={`flex items-center gap-2 py-1.5 pl-2 pr-1 ${selectorColors[index % selectorColors.length]}`}
          >
            <User className="h-3 w-3" />
            <span>{athlete.name}</span>
            <button
              onClick={() => handleRemove(athlete.id)}
              className="ml-1 rounded-full p-0.5 hover:bg-foreground/10"
            >
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}

        {selectedIds.length < maxSelection && availableAthletes.length > 0 && (
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 gap-1">
                <Plus className="h-4 w-4" />
                Add Athlete
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-0" align="start">
              <Command>
                <CommandInput placeholder="Search athletes..." />
                <CommandList>
                  <CommandEmpty>No athletes found.</CommandEmpty>
                  <CommandGroup>
                    {availableAthletes.map((athlete) => (
                      <CommandItem
                        key={athlete.id}
                        value={athlete.name}
                        onSelect={() => handleSelect(athlete.id)}
                      >
                        <User className="mr-2 h-4 w-4 text-muted-foreground" />
                        <span>{athlete.name}</span>
                        {athlete.sport && (
                          <span className="ml-auto text-xs text-muted-foreground">
                            {athlete.sport}
                          </span>
                        )}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        )}
      </div>

      {selectedIds.length < 2 && (
        <p className="text-sm text-muted-foreground">
          Select at least 2 athletes to compare their performance
        </p>
      )}
    </div>
  );
}

'use client';

import Link from 'next/link';
import { User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import type { Athlete } from '@/types/athlete';

interface AthleteCardProps {
  athlete: Athlete;
  className?: string;
}

export function AthleteCard({ athlete, className }: AthleteCardProps) {
  return (
    <Link
      href={`/athletes/${athlete.id}`}
      className={cn(
        'group block rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5',
        className
      )}
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
          <User className="h-6 w-6 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
            {athlete.name}
          </h3>
          <p className="text-sm text-muted-foreground truncate">
            {[athlete.position, athlete.team].filter(Boolean).join(' • ') || 'No details'}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {athlete.sport && (
          <Badge variant="secondary" className="text-xs">
            {athlete.sport}
          </Badge>
        )}
        {athlete.age && (
          <Badge variant="outline" className="text-xs">
            {athlete.age} yrs
          </Badge>
        )}
        {athlete.height && (
          <Badge variant="outline" className="text-xs">
            {athlete.height} cm
          </Badge>
        )}
        {athlete.weight && (
          <Badge variant="outline" className="text-xs">
            {athlete.weight} kg
          </Badge>
        )}
      </div>
    </Link>
  );
}

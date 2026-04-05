'use client';

import { format } from 'date-fns';
import { Clock, Flame, MessageSquare } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { TrainingSession, IntensityLevel } from '@/types/athlete';

interface SessionCardProps {
  session: TrainingSession;
  className?: string;
}

const intensityConfig: Record<IntensityLevel, { label: string; class: string }> = {
  low: { label: 'Low', class: 'bg-intensity-low/20 text-intensity-low border-intensity-low/30' },
  medium: { label: 'Medium', class: 'bg-intensity-medium/20 text-intensity-medium border-intensity-medium/30' },
  high: { label: 'High', class: 'bg-intensity-high/20 text-intensity-high border-intensity-high/30' },
};

export function SessionCard({ session, className }: SessionCardProps) {
  const intensity = intensityConfig[session.intensity_level];

  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-card p-5 transition-all hover:border-border/80',
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-foreground truncate">{session.workout_name}</h4>
          <p className="text-sm text-muted-foreground">
            {format(new Date(session.completed_at), 'MMM d, yyyy • h:mm a')}
          </p>
        </div>
        <Badge variant="outline" className={cn('shrink-0', intensity.class)}>
          {intensity.label}
        </Badge>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>{session.duration_minutes} min</span>
        </div>
        {session.calories_burned && (
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Flame className="h-4 w-4" />
            <span>{session.calories_burned.toLocaleString()} cal</span>
          </div>
        )}
      </div>

      {session.coach_remarks && (
        <div className="mt-3 flex items-start gap-2 rounded-lg bg-muted/30 p-3">
          <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
          <p className="text-sm text-muted-foreground line-clamp-2">
            {session.coach_remarks}
          </p>
        </div>
      )}
    </div>
  );
}

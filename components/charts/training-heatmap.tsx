'use client';

import { useMemo } from 'react';
import { format, eachDayOfInterval, subDays, startOfWeek, getDay } from 'date-fns';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import type { HeatmapDataPoint, IntensityLevel } from '@/types/athlete';

interface TrainingHeatmapProps {
  data: HeatmapDataPoint[];
  days?: number;
}

const intensityColors: Record<IntensityLevel, string> = {
  low: 'bg-intensity-low',
  medium: 'bg-intensity-medium',
  high: 'bg-intensity-high',
};

export function TrainingHeatmap({ data, days = 90 }: TrainingHeatmapProps) {
  const calendarData = useMemo(() => {
    const today = new Date();
    const startDate = subDays(today, days);
    const allDays = eachDayOfInterval({ start: startDate, end: today });

    // Group data by date
    const dataByDate = new Map<string, HeatmapDataPoint[]>();
    data.forEach((point) => {
      const existing = dataByDate.get(point.date) || [];
      existing.push(point);
      dataByDate.set(point.date, existing);
    });

    // Create calendar grid
    const weeks: Array<Array<{ date: Date; data: HeatmapDataPoint[] | null }>> = [];
    let currentWeek: Array<{ date: Date; data: HeatmapDataPoint[] | null }> = [];

    // Add empty cells for days before the start of the week
    const firstDayOfWeek = getDay(startDate);
    for (let i = 0; i < firstDayOfWeek; i++) {
      currentWeek.push({ date: new Date(0), data: null });
    }

    allDays.forEach((day) => {
      const dateStr = format(day, 'yyyy-MM-dd');
      const dayData = dataByDate.get(dateStr) || [];
      currentWeek.push({ date: day, data: dayData.length > 0 ? dayData : null });

      if (currentWeek.length === 7) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    });

    // Add remaining days
    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) {
        currentWeek.push({ date: new Date(0), data: null });
      }
      weeks.push(currentWeek);
    }

    return weeks;
  }, [data, days]);

  const getDominantIntensity = (dayData: HeatmapDataPoint[]): IntensityLevel | null => {
    if (dayData.length === 0) return null;

    const counts = { low: 0, medium: 0, high: 0 };
    dayData.forEach((d) => {
      counts[d.intensity_level] += d.count;
    });

    if (counts.high > 0) return 'high';
    if (counts.medium > 0) return 'medium';
    if (counts.low > 0) return 'low';
    return null;
  };

  const getTotalCount = (dayData: HeatmapDataPoint[]): number => {
    return dayData.reduce((sum, d) => sum + d.count, 0);
  };

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h3 className="mb-4 text-lg font-semibold text-foreground">Training Activity</h3>
      
      {/* Day labels */}
      <div className="mb-2 flex gap-1">
        <div className="w-8" />
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
          <div
            key={i}
            className="flex h-4 w-4 items-center justify-center text-xs text-muted-foreground"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Heatmap grid */}
      <div className="flex gap-1">
        {calendarData.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-1">
            {week.map((day, dayIndex) => {
              const isPlaceholder = day.date.getTime() === 0;
              const intensity = day.data ? getDominantIntensity(day.data) : null;
              const totalCount = day.data ? getTotalCount(day.data) : 0;

              if (isPlaceholder) {
                return <div key={dayIndex} className="h-4 w-4" />;
              }

              return (
                <Tooltip key={dayIndex}>
                  <TooltipTrigger asChild>
                    <div
                      className={cn(
                        'h-4 w-4 rounded-sm transition-all hover:ring-2 hover:ring-primary/50',
                        intensity
                          ? intensityColors[intensity]
                          : 'bg-muted/30'
                      )}
                      style={{
                        opacity: intensity ? Math.min(0.4 + totalCount * 0.2, 1) : 1,
                      }}
                    />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="font-medium">{format(day.date, 'MMM d, yyyy')}</p>
                    {totalCount > 0 ? (
                      <p className="text-xs text-muted-foreground">
                        {totalCount} workout{totalCount !== 1 ? 's' : ''}
                      </p>
                    ) : (
                      <p className="text-xs text-muted-foreground">No workouts</p>
                    )}
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="h-3 w-3 rounded-sm bg-muted/30" />
          <div className="h-3 w-3 rounded-sm bg-intensity-low opacity-50" />
          <div className="h-3 w-3 rounded-sm bg-intensity-low" />
          <div className="h-3 w-3 rounded-sm bg-intensity-medium" />
          <div className="h-3 w-3 rounded-sm bg-intensity-high" />
        </div>
        <span>More</span>
      </div>
    </div>
  );
}

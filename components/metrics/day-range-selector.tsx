'use client';

import { cn } from '@/lib/utils';

interface DayRangeSelectorProps {
  value: number;
  onChange: (days: number) => void;
}

const ranges = [
  { label: '7D', value: 7 },
  { label: '14D', value: 14 },
  { label: '30D', value: 30 },
  { label: '90D', value: 90 },
];

export function DayRangeSelector({ value, onChange }: DayRangeSelectorProps) {
  return (
    <div className="inline-flex rounded-lg border border-border bg-card p-1">
      {ranges.map((range) => (
        <button
          key={range.value}
          onClick={() => onChange(range.value)}
          className={cn(
            'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
            value === range.value
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {range.label}
        </button>
      ))}
    </div>
  );
}

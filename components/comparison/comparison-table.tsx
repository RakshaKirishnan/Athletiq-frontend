'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { METRIC_CONFIG, METRIC_TYPES, type AthleteRadarData } from '@/types/athlete';

interface ComparisonTableProps {
  data: AthleteRadarData[];
  onMetricClick?: (metricType: string) => void;
}

export function ComparisonTable({ data, onMetricClick }: ComparisonTableProps) {
  if (data.length === 0) {
    return null;
  }

  const findWinner = (metricType: string, isFatigue: boolean = false) => {
    let winnerId = '';
    let winningValue = isFatigue ? Infinity : -Infinity;

    data.forEach((athlete) => {
      const value = athlete.metrics[metricType as keyof typeof athlete.metrics] || 0;
      if (isFatigue) {
        // For fatigue, lower is better
        if (value < winningValue) {
          winningValue = value;
          winnerId = athlete.athlete_id;
        }
      } else {
        if (value > winningValue) {
          winningValue = value;
          winnerId = athlete.athlete_id;
        }
      }
    });

    return winnerId;
  };

  return (
    <div className="rounded-xl border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-32">Metric</TableHead>
            {data.map((athlete) => (
              <TableHead key={athlete.athlete_id} className="text-center">
                {athlete.athlete_name}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {METRIC_TYPES.map((metricType) => {
            const config = METRIC_CONFIG[metricType];
            const isFatigue = metricType === 'fatigue';
            const winnerId = findWinner(metricType, isFatigue);

            return (
              <TableRow
                key={metricType}
                className={onMetricClick ? 'cursor-pointer hover:bg-muted/50' : ''}
                onClick={() => onMetricClick?.(metricType)}
              >
                <TableCell className="font-medium">
                  <span style={{ color: config.color }}>{config.label}</span>
                  <span className="ml-1 text-xs text-muted-foreground">
                    ({config.unit})
                  </span>
                </TableCell>
                {data.map((athlete) => {
                  const value = athlete.metrics[metricType] || 0;
                  const isWinner = athlete.athlete_id === winnerId;

                  return (
                    <TableCell
                      key={athlete.athlete_id}
                      className={cn(
                        'text-center tabular-nums',
                        isWinner && 'font-bold text-metric-stamina'
                      )}
                    >
                      {value.toFixed(1)}
                    </TableCell>
                  );
                })}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

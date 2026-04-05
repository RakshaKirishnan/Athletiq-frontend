'use client';

import { useMemo } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';
import type { TrainingSession } from '@/types/athlete';

interface IntensityDonutChartProps {
  sessions: TrainingSession[];
}

const INTENSITY_CONFIG = {
  low:    { label: 'Low',    color: 'var(--metric-recovery)' },
  medium: { label: 'Medium', color: 'var(--metric-stamina)' },
  high:   { label: 'High',   color: 'var(--metric-speed)' },
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; payload: { sessions: number; minutes: number } }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="rounded-lg border border-border bg-popover/95 px-3 py-2 shadow-lg backdrop-blur-sm">
      <p className="font-medium text-foreground">{item.name} Intensity</p>
      <p className="text-sm text-muted-foreground">{item.value} session{item.value !== 1 ? 's' : ''}</p>
      <p className="text-sm text-muted-foreground">{item.payload.minutes} min total</p>
    </div>
  );
}

export function IntensityDonutChart({ sessions }: IntensityDonutChartProps) {
  const chartData = useMemo(() => {
    const counts = { low: 0, medium: 0, high: 0 };
    const minutes = { low: 0, medium: 0, high: 0 };

    sessions.forEach((s) => {
      counts[s.intensity_level] += 1;
      minutes[s.intensity_level] += s.duration_minutes;
    });

    return (['low', 'medium', 'high'] as const)
      .filter((level) => counts[level] > 0)
      .map((level) => ({
        name: INTENSITY_CONFIG[level].label,
        value: counts[level],
        minutes: minutes[level],
        color: INTENSITY_CONFIG[level].color,
      }));
  }, [sessions]);

  if (chartData.length === 0) {
    return null; // Parent handles empty state
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="mb-1 text-lg font-semibold text-foreground">Training Intensity Split</h2>
      <p className="mb-4 text-sm text-muted-foreground">Distribution of session intensity levels</p>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={65}
            outerRadius={100}
            paddingAngle={3}
            dataKey="value"
            animationDuration={700}
            animationEasing="ease-out"
          >
            {chartData.map((entry, index) => (
              <Cell key={index} fill={entry.color} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => (
              <span style={{ color: 'var(--foreground)', fontSize: 12 }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
      {/* Summary row */}
      <div className="mt-2 flex justify-around border-t border-border pt-4">
        {chartData.map((item) => (
          <div key={item.name} className="text-center">
            <p className="text-lg font-bold" style={{ color: item.color }}>{item.value}</p>
            <p className="text-xs text-muted-foreground">{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

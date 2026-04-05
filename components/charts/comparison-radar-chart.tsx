'use client';

import { useMemo } from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip,
} from 'recharts';
import { METRIC_CONFIG, METRIC_TYPES, type MetricType, type AthleteRadarData } from '@/types/athlete';

interface ComparisonRadarChartProps {
  data: AthleteRadarData[];
}

// Generate distinct colors for each athlete
const athleteColors = [
  'oklch(0.7 0.2 250)', // Blue
  'oklch(0.7 0.2 145)', // Green
  'oklch(0.7 0.2 50)',  // Orange
  'oklch(0.65 0.22 25)', // Red
  'oklch(0.6 0.2 300)', // Purple
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;

  const metricType = label?.toLowerCase().replace(' ', '_') as MetricType;
  const config = METRIC_CONFIG[metricType];

  return (
    <div className="rounded-lg border border-border bg-popover/95 px-3 py-2 shadow-lg backdrop-blur-sm">
      <p className="mb-1 font-medium text-foreground">{label}</p>
      {payload.map((entry, index) => (
        <p key={index} className="text-sm" style={{ color: entry.color }}>
          {entry.name}: {entry.value?.toFixed(1) || '—'} {config?.unit || ''}
        </p>
      ))}
    </div>
  );
}

export function ComparisonRadarChart({ data }: ComparisonRadarChartProps) {
  const chartData = useMemo(() => {
    return METRIC_TYPES.map((metricType) => {
      const config = METRIC_CONFIG[metricType];
      const point: Record<string, string | number> = {
        metric: config.label,
        fullMark: 100,
      };

      data.forEach((athlete) => {
        // Normalize value to 0-100 scale based on metric config
        const rawValue = athlete.metrics[metricType] || 0;
        const normalized = Math.min(
          100,
          (rawValue / config.maxValue) * 100
        );
        point[athlete.athlete_name] = normalized;
        point[`${athlete.athlete_name}_raw`] = rawValue;
      });

      return point;
    });
  }, [data]);

  if (data.length === 0) {
    return (
      <div className="flex h-96 items-center justify-center rounded-xl border border-dashed border-border bg-card/50 text-muted-foreground">
        Select at least 2 athletes to compare
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h3 className="mb-4 text-lg font-semibold text-foreground">Performance Comparison</h3>
      <ResponsiveContainer width="100%" height={400}>
        <RadarChart data={chartData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
          <PolarGrid stroke="var(--border)" strokeOpacity={0.5} />
          <PolarAngleAxis
            dataKey="metric"
            tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }}
            tickCount={5}
          />
          {data.map((athlete, index) => (
            <Radar
              key={athlete.athlete_id}
              name={athlete.athlete_name}
              dataKey={athlete.athlete_name}
              stroke={athleteColors[index % athleteColors.length]}
              fill={athleteColors[index % athleteColors.length]}
              fillOpacity={0.2}
              strokeWidth={2}
              dot={{
                r: 4,
                fill: athleteColors[index % athleteColors.length],
              }}
              animationDuration={800}
              animationEasing="ease-out"
            />
          ))}
          <Legend
            wrapperStyle={{ paddingTop: '20px' }}
            formatter={(value) => (
              <span style={{ color: 'var(--foreground)' }}>{value}</span>
            )}
          />
          <Tooltip content={<CustomTooltip />} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

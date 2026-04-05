'use client';

import { useMemo } from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
} from 'recharts';
import { METRIC_CONFIG, METRIC_TYPES, type MetricType, type AthleteSummary } from '@/types/athlete';

interface AthleteRadarChartProps {
  summary: AthleteSummary;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; payload: { metric: string; raw: number; unit: string } }>;
  label?: string;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-lg border border-border bg-popover/95 px-3 py-2 shadow-lg backdrop-blur-sm">
      <p className="font-medium text-foreground">{item.metric}</p>
      <p className="text-sm text-muted-foreground">
        {item.raw != null ? `${item.raw.toFixed(1)} ${item.unit}` : 'No data'}
      </p>
    </div>
  );
}

// Map AthleteSummary fields → MetricType values
const SUMMARY_KEY: Record<MetricType, keyof AthleteSummary> = {
  speed:      'latest_speed',
  stamina:    'latest_stamina',
  strength:   'latest_strength',
  heart_rate: 'latest_heart_rate',
  vo2_max:    'latest_vo2_max',
  sleep:      'latest_sleep',
  recovery:   'latest_recovery',
  fatigue:    'latest_fatigue',
};

export function AthleteRadarChart({ summary }: AthleteRadarChartProps) {
  const chartData = useMemo(() => {
    return METRIC_TYPES.map((metricType) => {
      const config = METRIC_CONFIG[metricType];
      const raw = summary[SUMMARY_KEY[metricType]] as number | null | undefined;
      // Normalize to 0–100 based on metric config range
      const normalized = raw != null
        ? Math.min(100, Math.max(0, ((raw - config.minValue) / (config.maxValue - config.minValue)) * 100))
        : 0;
      return {
        metric: config.label,
        value: normalized,
        raw,
        unit: config.unit,
        fullMark: 100,
      };
    });
  }, [summary]);

  const hasData = METRIC_TYPES.some((mt) => {
    const raw = summary[SUMMARY_KEY[mt]];
    return raw != null;
  });

  if (!hasData) {
    return (
      <div className="flex h-72 items-center justify-center rounded-xl border border-dashed border-border bg-card/50 text-sm text-muted-foreground">
        Log metrics to see the performance radar
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="mb-1 text-lg font-semibold text-foreground">Performance Overview</h2>
      <p className="mb-4 text-sm text-muted-foreground">Normalized across all 8 metrics</p>
      <ResponsiveContainer width="100%" height={320}>
        <RadarChart data={chartData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
          <PolarGrid stroke="var(--border)" strokeOpacity={0.5} />
          <PolarAngleAxis
            dataKey="metric"
            tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: 'var(--muted-foreground)', fontSize: 9 }}
            tickCount={4}
          />
          <Radar
            name={summary.name}
            dataKey="value"
            stroke="var(--primary)"
            fill="var(--primary)"
            fillOpacity={0.25}
            strokeWidth={2}
            dot={{ r: 3, fill: 'var(--primary)' }}
            animationDuration={800}
            animationEasing="ease-out"
          />
          <Tooltip content={<CustomTooltip />} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

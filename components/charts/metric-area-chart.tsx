'use client';

import { useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import { format } from 'date-fns';
import type { TrendDataPoint } from '@/types/athlete';
import { METRIC_CONFIG, type MetricType } from '@/types/athlete';

interface MetricAreaChartProps {
  data: TrendDataPoint[];
  metricType: MetricType;
  average?: number;
  className?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; payload: { timestamp: string } }>;
  metricType: MetricType;
}

function CustomTooltip({ active, payload, metricType }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;

  const config = METRIC_CONFIG[metricType];
  const data = payload[0];

  return (
    <div className="rounded-lg border border-border bg-popover/95 px-3 py-2 shadow-lg backdrop-blur-sm">
      <p className="text-xs text-muted-foreground">
        {format(new Date(data.payload.timestamp), 'MMM d, yyyy h:mm a')}
      </p>
      <p className="text-lg font-semibold" style={{ color: config.color }}>
        {data.value.toLocaleString(undefined, { maximumFractionDigits: 1 })} {config.unit}
      </p>
    </div>
  );
}

export function MetricAreaChart({
  data,
  metricType,
  average,
  className,
}: MetricAreaChartProps) {
  const config = METRIC_CONFIG[metricType];

  const chartData = useMemo(() => {
    return data.map((point) => ({
      ...point,
      timestamp: point.timestamp,
      date: format(new Date(point.timestamp), 'MMM d'),
    }));
  }, [data]);

  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-border bg-card/50 text-muted-foreground">
        No data available for this period
      </div>
    );
  }

  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`gradient-${metricType}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={config.color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={config.color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border)"
            strokeOpacity={0.5}
            vertical={false}
          />
          <XAxis
            dataKey="date"
            stroke="var(--muted-foreground)"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            dy={10}
          />
          <YAxis
            stroke="var(--muted-foreground)"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            dx={-10}
            tickFormatter={(value) => value.toLocaleString()}
          />
          <Tooltip content={<CustomTooltip metricType={metricType} />} />
          {average !== undefined && (
            <ReferenceLine
              y={average}
              stroke={config.color}
              strokeDasharray="5 5"
              strokeOpacity={0.7}
              label={{
                value: `Avg: ${average.toFixed(1)}`,
                position: 'right',
                fill: config.color,
                fontSize: 11,
              }}
            />
          )}
          <Area
            type="monotone"
            dataKey="value"
            stroke={config.color}
            strokeWidth={2}
            fill={`url(#gradient-${metricType})`}
            animationDuration={800}
            animationEasing="ease-out"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

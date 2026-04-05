'use client';

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { METRIC_CONFIG, type MetricType, type MetricComparisonData } from '@/types/athlete';

interface MetricBarChartProps {
  data: MetricComparisonData[];
  metricType: MetricType;
}

// Generate distinct colors for each athlete
const athleteColors = [
  'oklch(0.7 0.2 250)',
  'oklch(0.7 0.2 145)',
  'oklch(0.7 0.2 50)',
  'oklch(0.65 0.22 25)',
  'oklch(0.6 0.2 300)',
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; payload: MetricComparisonData }>;
  metricType: MetricType;
}

function CustomTooltip({ active, payload, metricType }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;

  const config = METRIC_CONFIG[metricType];
  const data = payload[0];

  return (
    <div className="rounded-lg border border-border bg-popover/95 px-3 py-2 shadow-lg backdrop-blur-sm">
      <p className="font-medium text-foreground">{data.payload.athlete_name}</p>
      <p className="text-sm" style={{ color: config.color }}>
        {data.value.toFixed(1)} {data.payload.unit}
      </p>
    </div>
  );
}

export function MetricBarChart({ data, metricType }: MetricBarChartProps) {
  const config = METRIC_CONFIG[metricType];

  // Sort data by value descending
  const sortedData = [...data].sort((a, b) => b.value - a.value);

  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-border bg-card/50 text-muted-foreground">
        No comparison data available
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h3 className="mb-4 text-lg font-semibold text-foreground">
        {config.label} Comparison
      </h3>
      <ResponsiveContainer width="100%" height={Math.max(200, data.length * 50)}>
        <BarChart
          data={sortedData}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" strokeOpacity={0.5} horizontal={true} vertical={false} />
          <XAxis
            type="number"
            tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="athlete_name"
            tick={{ fill: 'var(--foreground)', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={100}
          />
          <Tooltip content={<CustomTooltip metricType={metricType} />} />
          <Bar
            dataKey="value"
            radius={[0, 4, 4, 0]}
            animationDuration={800}
            animationEasing="ease-out"
          >
            {sortedData.map((_, index) => (
              <Cell
                key={index}
                fill={index === 0 ? config.color : athleteColors[index % athleteColors.length]}
                fillOpacity={index === 0 ? 1 : 0.7}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import {
  Zap,
  Battery,
  Dumbbell,
  Heart,
  Wind,
  Moon,
  RefreshCw,
  AlertTriangle,
} from 'lucide-react';
import { SparklineChart } from './sparkline-chart';
import type { MetricType } from '@/types/athlete';
import { METRIC_CONFIG } from '@/types/athlete';

interface MetricTileProps {
  athleteId: string;
  metricType: MetricType;
  value: number | null | undefined;
  previousValue?: number;
  sparklineData?: number[];
  className?: string;
}

const iconMap: Record<MetricType, React.ElementType> = {
  speed: Zap,
  stamina: Battery,
  strength: Dumbbell,
  heart_rate: Heart,
  vo2_max: Wind,
  sleep: Moon,
  recovery: RefreshCw,
  fatigue: AlertTriangle,
};

export function MetricTile({
  athleteId,
  metricType,
  value,
  previousValue,
  sparklineData,
  className,
}: MetricTileProps) {
  const config = METRIC_CONFIG[metricType];
  const Icon = iconMap[metricType];

  const trend =
    value !== null && value !== undefined && previousValue
      ? ((value - previousValue) / previousValue) * 100
      : undefined;

  const getTrendIcon = () => {
    if (trend === undefined || Math.abs(trend) < 0.1) {
      return <Minus className="h-3 w-3" />;
    }
    return trend > 0 ? (
      <TrendingUp className="h-3 w-3" />
    ) : (
      <TrendingDown className="h-3 w-3" />
    );
  };

  const getTrendColor = () => {
    if (trend === undefined || Math.abs(trend) < 0.1) return 'text-muted-foreground';
    // For fatigue, lower is better
    if (metricType === 'fatigue') {
      return trend < 0 ? 'text-metric-stamina' : 'text-destructive';
    }
    return trend > 0 ? 'text-metric-stamina' : 'text-destructive';
  };

  return (
    <Link
      href={`/athletes/${athleteId}/metrics/${metricType}`}
      className={cn(
        'group block rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{config.label}</p>
          <div className="flex items-baseline gap-1.5">
            <span
              className="text-2xl font-semibold tracking-tight transition-colors group-hover:brightness-110"
              style={{ color: config.color }}
            >
              {value !== null && value !== undefined ? value.toLocaleString(undefined, { maximumFractionDigits: 1 }) : '—'}
            </span>
            <span className="text-sm text-muted-foreground">{config.unit}</span>
          </div>
        </div>
        <div
          className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors"
          style={{
            backgroundColor: `color-mix(in oklch, ${config.color} 15%, transparent)`,
          }}
        >
          <Icon className="h-5 w-5" style={{ color: config.color }} />
        </div>
      </div>

      {/* Sparkline */}
      {sparklineData && sparklineData.length > 1 && (
        <div className="mt-3 h-12">
          <SparklineChart data={sparklineData} color={config.color} />
        </div>
      )}

      {/* Trend */}
      {trend !== undefined && (
        <div className={cn('mt-2 flex items-center gap-1.5 text-xs', getTrendColor())}>
          {getTrendIcon()}
          <span className="font-medium">
            {trend > 0 ? '+' : ''}
            {trend.toFixed(1)}%
          </span>
          <span className="text-muted-foreground">vs previous</span>
        </div>
      )}
    </Link>
  );
}

import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: number;
  trendLabel?: string;
  icon?: ReactNode;
  color?: string;
  className?: string;
}

export function StatCard({
  label,
  value,
  unit,
  trend,
  trendLabel,
  icon,
  color,
  className,
}: StatCardProps) {
  const getTrendIcon = () => {
    if (trend === undefined || trend === 0) {
      return <Minus className="h-3 w-3" />;
    }
    return trend > 0 ? (
      <TrendingUp className="h-3 w-3" />
    ) : (
      <TrendingDown className="h-3 w-3" />
    );
  };

  const getTrendColor = () => {
    if (trend === undefined || trend === 0) return 'text-muted-foreground';
    return trend > 0 ? 'text-metric-stamina' : 'text-destructive';
  };

  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-card p-5 transition-all hover:border-border/80',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <div className="flex items-baseline gap-1.5">
            <span
              className="text-2xl font-semibold tracking-tight"
              style={{ color: color || 'var(--foreground)' }}
            >
              {typeof value === 'number' ? value.toLocaleString() : value}
            </span>
            {unit && (
              <span className="text-sm text-muted-foreground">{unit}</span>
            )}
          </div>
        </div>
        {icon && (
          <div
            className="flex h-10 w-10 items-center justify-center rounded-lg"
            style={{ backgroundColor: `color-mix(in oklch, ${color || 'var(--primary)'} 15%, transparent)` }}
          >
            <span style={{ color: color || 'var(--primary)' }}>{icon}</span>
          </div>
        )}
      </div>

      {trend !== undefined && (
        <div className={cn('mt-3 flex items-center gap-1.5 text-xs', getTrendColor())}>
          {getTrendIcon()}
          <span className="font-medium">
            {trend > 0 ? '+' : ''}
            {trend.toFixed(1)}%
          </span>
          {trendLabel && (
            <span className="text-muted-foreground">{trendLabel}</span>
          )}
        </div>
      )}
    </div>
  );
}

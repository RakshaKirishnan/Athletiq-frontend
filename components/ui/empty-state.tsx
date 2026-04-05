import { cn } from '@/lib/utils';
import { Users, Dumbbell, BarChart3, AlertCircle } from 'lucide-react';
import type { ReactNode } from 'react';

type EmptyStateVariant = 'athletes' | 'training' | 'metrics' | 'error';

interface EmptyStateProps {
  variant?: EmptyStateVariant;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

const iconMap: Record<EmptyStateVariant, React.ElementType> = {
  athletes: Users,
  training: Dumbbell,
  metrics: BarChart3,
  error: AlertCircle,
};

export function EmptyState({
  variant = 'athletes',
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  const Icon = iconMap[variant];

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 p-12 text-center',
        className
      )}
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="mb-1 text-lg font-medium text-foreground">{title}</h3>
      {description && (
        <p className="mb-4 max-w-sm text-sm text-muted-foreground">{description}</p>
      )}
      {action}
    </div>
  );
}

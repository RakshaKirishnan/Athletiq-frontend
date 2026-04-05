import { cn } from '@/lib/utils';

interface SkeletonCardProps {
  className?: string;
}

export function SkeletonCard({ className }: SkeletonCardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-card p-6 animate-pulse',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className="h-4 w-20 rounded bg-muted" />
          <div className="h-8 w-32 rounded bg-muted" />
        </div>
        <div className="h-10 w-10 rounded-lg bg-muted" />
      </div>
      <div className="mt-4 h-12 w-full rounded bg-muted" />
    </div>
  );
}

export function SkeletonAthleteCard({ className }: SkeletonCardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-card p-5 animate-pulse',
        className
      )}
    >
      <div className="flex items-start gap-4">
        <div className="h-12 w-12 rounded-full bg-muted" />
        <div className="flex-1 space-y-2">
          <div className="h-5 w-32 rounded bg-muted" />
          <div className="h-4 w-48 rounded bg-muted" />
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <div className="h-6 w-16 rounded-full bg-muted" />
        <div className="h-6 w-20 rounded-full bg-muted" />
      </div>
    </div>
  );
}

export function SkeletonChart({ className }: SkeletonCardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-card p-6 animate-pulse',
        className
      )}
    >
      <div className="mb-4 space-y-2">
        <div className="h-5 w-32 rounded bg-muted" />
        <div className="h-4 w-48 rounded bg-muted" />
      </div>
      <div className="h-64 w-full rounded-lg bg-muted" />
    </div>
  );
}

export function SkeletonTable({ className, rows = 5 }: SkeletonCardProps & { rows?: number }) {
  return (
    <div className={cn('rounded-xl border border-border bg-card animate-pulse', className)}>
      <div className="border-b border-border p-4">
        <div className="flex gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-4 flex-1 rounded bg-muted" />
          ))}
        </div>
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="border-b border-border p-4 last:border-0">
          <div className="flex gap-4">
            {[1, 2, 3, 4].map((j) => (
              <div key={j} className="h-4 flex-1 rounded bg-muted" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

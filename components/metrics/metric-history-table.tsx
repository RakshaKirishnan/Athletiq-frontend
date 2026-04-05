'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { MetricReading } from '@/types/athlete';

interface MetricHistoryTableProps {
  data: MetricReading[];
  pageSize?: number;
}

export function MetricHistoryTable({ data, pageSize = 10 }: MetricHistoryTableProps) {
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(data.length / pageSize);
  const startIndex = page * pageSize;
  const paginatedData = data.slice(startIndex, startIndex + pageSize);

  if (data.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-card/50 p-8 text-center text-muted-foreground">
        No metric history available
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Value</TableHead>
            <TableHead>Unit</TableHead>
            <TableHead className="hidden sm:table-cell">Notes</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {paginatedData.map((reading) => (
            <TableRow key={reading.id}>
              <TableCell className="font-medium">
                {format(new Date(reading.recorded_at), 'MMM d, yyyy')}
                <span className="ml-2 text-xs text-muted-foreground">
                  {format(new Date(reading.recorded_at), 'h:mm a')}
                </span>
              </TableCell>
              <TableCell className="font-semibold">
                {reading.value.toLocaleString(undefined, { maximumFractionDigits: 1 })}
              </TableCell>
              <TableCell className="text-muted-foreground">{reading.unit}</TableCell>
              <TableCell className="hidden max-w-xs truncate text-muted-foreground sm:table-cell">
                {reading.notes || '—'}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-border px-4 py-3">
          <p className="text-sm text-muted-foreground">
            Showing {startIndex + 1}-{Math.min(startIndex + pageSize, data.length)} of{' '}
            {data.length}
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

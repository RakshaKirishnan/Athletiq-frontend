'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Info } from 'lucide-react';
import { METRIC_TYPES, METRIC_CONFIG, type MetricType } from '@/types/athlete';

const logMetricSchema = z.object({
  value: z.number().positive('Value must be positive'),
  unit: z.string().min(1, 'Unit is required'),
  notes: z.string().max(500).optional(),
});

type LogMetricFormData = z.infer<typeof logMetricSchema>;

interface LogMetricFormProps {
  onSubmit: (metricType: MetricType, data: LogMetricFormData) => Promise<void>;
  isLoading?: boolean;
}

// Per-metric descriptions shown in the info tooltip
const METRIC_INFO: Record<MetricType, { description: string; format: string; why: string }> = {
  speed: {
    description: 'Maximum or average running/moving speed recorded in a session.',
    format: 'Numeric value in km/h (e.g., 28.5)',
    why: 'Tracks sprint capacity and locomotion improvement over time.',
  },
  stamina: {
    description: 'Duration of sustained aerobic effort before performance drops.',
    format: 'Numeric value in minutes (e.g., 45)',
    why: 'Measures cardiovascular endurance and pacing ability.',
  },
  strength: {
    description: 'Peak load lifted or force generated in a key strength exercise.',
    format: 'Numeric value in kilograms (e.g., 120)',
    why: 'Monitors progressive overload and muscular development.',
  },
  heart_rate: {
    description: 'Resting or peak heart rate measured during or after exercise.',
    format: 'Numeric value in bpm (e.g., 72 for resting, 175 for peak)',
    why: 'A lower resting HR and faster recovery indicate better cardiovascular fitness.',
  },
  vo2_max: {
    description: 'Maximum oxygen uptake — the gold-standard measure of aerobic fitness.',
    format: 'Numeric value in ml/kg/min (e.g., 52.4)',
    why: 'Higher VO2 Max directly correlates with endurance performance potential.',
  },
  sleep: {
    description: 'Total sleep duration recorded the previous night.',
    format: 'Numeric value in hours (e.g., 7.5)',
    why: 'Sleep quality and quantity are the single biggest recovery and adaptation factors.',
  },
  recovery: {
    description: 'Subjective or HRV-based recovery score after a training day.',
    format: 'Percentage from 0–100 (e.g., 82)',
    why: 'Guides training load decisions — low recovery = risk of overtraining.',
  },
  fatigue: {
    description: 'Perceived or measured fatigue level after recent training.',
    format: 'Scale from 0–100 (e.g., 35 = moderate fatigue)',
    why: 'Tracking fatigue prevents injury and helps schedule rest days intelligently.',
  },
};

export function LogMetricForm({ onSubmit, isLoading = false }: LogMetricFormProps) {
  const [selectedMetric, setSelectedMetric] = useState<MetricType | ''>('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<LogMetricFormData>({
    resolver: zodResolver(logMetricSchema),
  });

  const handleMetricChange = (value: MetricType) => {
    setSelectedMetric(value);
    const config = METRIC_CONFIG[value];
    setValue('unit', config.unit);
  };

  const handleFormSubmit = async (data: LogMetricFormData) => {
    if (!selectedMetric) return;
    await onSubmit(selectedMetric, data);
    reset();
    setSelectedMetric('');
  };

  const info = selectedMetric ? METRIC_INFO[selectedMetric] : null;

  return (
    <TooltipProvider>
      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="rounded-xl border border-border bg-card p-6"
      >
        <h3 className="mb-4 text-lg font-semibold text-foreground">Log New Metric</h3>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {/* Metric Type */}
          <div className="space-y-2">
            <Label>Metric Type</Label>
            <Select
              value={selectedMetric}
              onValueChange={(value) => handleMetricChange(value as MetricType)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select metric" />
              </SelectTrigger>
              <SelectContent>
                {METRIC_TYPES.map((type) => (
                  <SelectItem key={type} value={type}>
                    {METRIC_CONFIG[type].label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Value */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <Label htmlFor="value">Value</Label>
              {info && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button type="button" className="text-muted-foreground hover:text-foreground transition-colors">
                      <Info className="h-3.5 w-3.5" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="max-w-xs space-y-1.5 p-3 text-sm">
                    <p className="font-medium">{METRIC_CONFIG[selectedMetric as MetricType].label}</p>
                    <p className="text-muted-foreground">{info.description}</p>
                    <p><span className="font-medium">Format:</span> {info.format}</p>
                    <p><span className="font-medium">Why track it:</span> {info.why}</p>
                  </TooltipContent>
                </Tooltip>
              )}
            </div>
            <Input
              id="value"
              type="number"
              step="0.1"
              placeholder={info ? `e.g., ${METRIC_CONFIG[selectedMetric as MetricType]?.minValue ?? 0}` : 'Enter value'}
              {...register('value', { valueAsNumber: true })}
              className={errors.value ? 'border-destructive' : ''}
            />
            {errors.value && (
              <p className="text-xs text-destructive">{errors.value.message}</p>
            )}
          </div>

          {/* Unit */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <Label htmlFor="unit">Unit</Label>
              {info && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button type="button" className="text-muted-foreground hover:text-foreground transition-colors">
                      <Info className="h-3.5 w-3.5" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="max-w-xs p-3 text-sm">
                    <p>Unit is auto-filled based on the metric type. You can override it if needed.</p>
                    <p className="mt-1 font-medium">
                      Standard unit: {METRIC_CONFIG[selectedMetric as MetricType]?.unit}
                    </p>
                  </TooltipContent>
                </Tooltip>
              )}
            </div>
            <Input
              id="unit"
              placeholder="e.g., km/h"
              {...register('unit')}
              className={errors.unit ? 'border-destructive' : ''}
            />
          </div>

          {/* Notes */}
          <div className="space-y-2 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-1.5">
              <Label htmlFor="notes">Notes (optional)</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button type="button" className="text-muted-foreground hover:text-foreground transition-colors">
                    <Info className="h-3.5 w-3.5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top" className="max-w-xs p-3 text-sm">
                  <p>Add context — e.g., "post-match reading", "altitude training", "felt fatigued". Max 500 characters.</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <Input
              id="notes"
              placeholder="Add notes..."
              {...register('notes')}
            />
          </div>

          {/* Submit */}
          <div className="flex items-end">
            <Button
              type="submit"
              disabled={!selectedMetric || isLoading}
              className="w-full"
            >
              {isLoading && <Spinner className="mr-2 h-4 w-4" />}
              Log Metric
            </Button>
          </div>
        </div>
      </form>
    </TooltipProvider>
  );
}

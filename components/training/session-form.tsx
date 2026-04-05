'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { trainingSessionCreateSchema } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Spinner } from '@/components/ui/spinner';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { z } from 'zod';

type SessionFormData = Omit<z.infer<typeof trainingSessionCreateSchema>, 'athlete_id'>;

interface SessionFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: SessionFormData) => Promise<void>;
  isLoading?: boolean;
}

export function SessionForm({
  open,
  onOpenChange,
  onSubmit,
  isLoading = false,
}: SessionFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<SessionFormData>({
    resolver: zodResolver(
      trainingSessionCreateSchema.omit({ athlete_id: true })
    ),
    defaultValues: {
      workout_name: '',
      intensity_level: 'medium',
      duration_minutes: 30,
      completed_at: new Date().toISOString().slice(0, 16),
    },
  });

  const handleFormSubmit = async (data: SessionFormData) => {
    await onSubmit(data);
    reset();
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle>Log Training Session</SheetTitle>
          <SheetDescription>
            Record a completed training session with workout details.
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
          {/* Workout Name */}
          <div className="space-y-2">
            <Label htmlFor="workout_name">
              Workout Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="workout_name"
              placeholder="e.g., HIIT Cardio Session"
              {...register('workout_name')}
              className={errors.workout_name ? 'border-destructive' : ''}
            />
            {errors.workout_name && (
              <p className="text-sm text-destructive">{errors.workout_name.message}</p>
            )}
          </div>

          {/* Intensity Level */}
          <div className="space-y-2">
            <Label>
              Intensity Level <span className="text-destructive">*</span>
            </Label>
            <Select
              value={watch('intensity_level')}
              onValueChange={(value) =>
                setValue('intensity_level', value as 'low' | 'medium' | 'high')
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low - Recovery day</SelectItem>
                <SelectItem value="medium">Medium - Steady-state</SelectItem>
                <SelectItem value="high">High - Intense effort</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Duration & Calories */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration_minutes">
                Duration (min) <span className="text-destructive">*</span>
              </Label>
              <Input
                id="duration_minutes"
                type="number"
                step="0.5"
                min="0.5"
                max="480"
                {...register('duration_minutes', { valueAsNumber: true })}
                className={errors.duration_minutes ? 'border-destructive' : ''}
              />
              {errors.duration_minutes && (
                <p className="text-sm text-destructive">{errors.duration_minutes.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="calories_burned">Calories Burned</Label>
              <Input
                id="calories_burned"
                type="number"
                min="0"
                placeholder="e.g., 500"
                {...register('calories_burned', { valueAsNumber: true })}
              />
            </div>
          </div>

          {/* Completed At */}
          <div className="space-y-2">
            <Label htmlFor="completed_at">
              Completed At <span className="text-destructive">*</span>
            </Label>
            <Input
              id="completed_at"
              type="datetime-local"
              {...register('completed_at')}
              className={errors.completed_at ? 'border-destructive' : ''}
            />
            {errors.completed_at && (
              <p className="text-sm text-destructive">{errors.completed_at.message}</p>
            )}
          </div>

          {/* Coach Remarks */}
          <div className="space-y-2">
            <Label htmlFor="coach_remarks">Coach Remarks</Label>
            <Textarea
              id="coach_remarks"
              placeholder="Add notes about the session..."
              rows={3}
              {...register('coach_remarks')}
            />
          </div>

          {/* Submit */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={isLoading}>
              {isLoading && <Spinner className="mr-2 h-4 w-4" />}
              Log Session
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}

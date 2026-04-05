'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { athleteCreateSchema, type AthleteCreateSchema } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import type { Athlete } from '@/types/athlete';

interface AthleteFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: AthleteCreateSchema) => Promise<void>;
  defaultValues?: Partial<Athlete>;
  isLoading?: boolean;
  mode?: 'create' | 'edit';
}

export function AthleteForm({
  open,
  onOpenChange,
  onSubmit,
  defaultValues,
  isLoading = false,
  mode = 'create',
}: AthleteFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AthleteCreateSchema>({
    resolver: zodResolver(athleteCreateSchema),
    defaultValues: {
      name: defaultValues?.name || '',
      age: defaultValues?.age || undefined,
      sport: defaultValues?.sport || '',
      position: defaultValues?.position || '',
      height: defaultValues?.height || undefined,
      weight: defaultValues?.weight || undefined,
      team: defaultValues?.team || '',
    },
  });

  const handleFormSubmit = async (data: AthleteCreateSchema) => {
    await onSubmit(data);
    reset();
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle>
            {mode === 'create' ? 'Add New Athlete' : 'Edit Athlete'}
          </SheetTitle>
          <SheetDescription>
            {mode === 'create'
              ? 'Create a new athlete profile to start tracking performance.'
              : 'Update athlete profile information.'}
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">
              Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="name"
              placeholder="Enter athlete name"
              {...register('name')}
              className={errors.name ? 'border-destructive' : ''}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          {/* Sport & Position */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="sport">Sport</Label>
              <Input
                id="sport"
                placeholder="e.g., Football"
                {...register('sport')}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="position">Position</Label>
              <Input
                id="position"
                placeholder="e.g., Striker"
                {...register('position')}
              />
            </div>
          </div>

          {/* Team */}
          <div className="space-y-2">
            <Label htmlFor="team">Team</Label>
            <Input
              id="team"
              placeholder="e.g., Manchester United"
              {...register('team')}
            />
          </div>

          {/* Age */}
          <div className="space-y-2">
            <Label htmlFor="age">Age</Label>
            <Input
              id="age"
              type="number"
              placeholder="e.g., 25"
              {...register('age', { valueAsNumber: true })}
              className={errors.age ? 'border-destructive' : ''}
            />
            {errors.age && (
              <p className="text-sm text-destructive">{errors.age.message}</p>
            )}
          </div>

          {/* Height & Weight */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="height">Height (cm)</Label>
              <Input
                id="height"
                type="number"
                step="0.1"
                placeholder="e.g., 180"
                {...register('height', { valueAsNumber: true })}
                className={errors.height ? 'border-destructive' : ''}
              />
              {errors.height && (
                <p className="text-sm text-destructive">{errors.height.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                step="0.1"
                placeholder="e.g., 75"
                {...register('weight', { valueAsNumber: true })}
                className={errors.weight ? 'border-destructive' : ''}
              />
              {errors.weight && (
                <p className="text-sm text-destructive">{errors.weight.message}</p>
              )}
            </div>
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
              {mode === 'create' ? 'Create Athlete' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}

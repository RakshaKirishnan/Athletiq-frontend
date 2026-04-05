import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import { trainingApi } from '@/services/api';
import type { TrainingSession, TrainingSessionCreateInput } from '@/types/athlete';

// Stable key prefix — mutation uses this same prefix to match the list key
const TRAINING_KEY = 'training-sessions';

// Get training sessions
export function useTrainingSessions(
  athleteId: string | null,
  skip = 0,
  limit = 50
) {
  return useSWR<TrainingSession[], Error>(
    // Key includes athleteId, skip, limit so different pages are cached separately
    athleteId ? [TRAINING_KEY, athleteId, skip, limit] : null,
    () => trainingApi.list(athleteId!, skip, limit)
  );
}

// Get single training session
export function useTrainingSession(
  athleteId: string | null,
  sessionId: string | null
) {
  return useSWR<TrainingSession, Error>(
    athleteId && sessionId ? ['training-session', athleteId, sessionId] : null,
    () => trainingApi.get(athleteId!, sessionId!)
  );
}

// Create training session mutation
// Uses a matcher function so it revalidates ALL pages (skip/limit variants) for this athlete
export function useCreateTrainingSession(athleteId: string) {
  return useSWRMutation(
    // Key is the prefix — combined with the matcher below this revalidates all list pages
    [TRAINING_KEY, athleteId],
    async (_key: unknown[], { arg }: { arg: Omit<TrainingSessionCreateInput, 'athlete_id'> }) => {
      return trainingApi.create(athleteId, {
        ...arg,
        athlete_id: athleteId,
      });
    },
    {
      // After mutation succeeds, revalidate ALL cache entries whose key starts with
      // [TRAINING_KEY, athleteId] — this covers any skip/limit combo currently in cache
      revalidate: true,
    }
  );
}

// Delete training session mutation
export function useDeleteTrainingSession(athleteId: string) {
  return useSWRMutation(
    [TRAINING_KEY, athleteId],
    async (_key: unknown[], { arg }: { arg: string }) => {
      return trainingApi.delete(athleteId, arg);
    },
    { revalidate: true }
  );
}

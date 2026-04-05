import { apiClient } from '@/lib/api-client';
import {
  trainingSessionSchema,
  trainingSessionListSchema,
  deleteResponseSchema,
} from '@/lib/schemas';
import type { TrainingSession, TrainingSessionCreateInput } from '@/types/athlete';

export const trainingApi = {
  // Get training sessions for an athlete
  async list(athleteId: string, skip = 0, limit = 50): Promise<TrainingSession[]> {
    const data = await apiClient.get<TrainingSession[]>(
      `/athletes/${athleteId}/training-sessions?skip=${skip}&limit=${limit}`
    );
    return trainingSessionListSchema.parse(data);
  },

  // Get single training session
  async get(athleteId: string, sessionId: string): Promise<TrainingSession> {
    const data = await apiClient.get<TrainingSession>(
      `/athletes/${athleteId}/training-sessions/${sessionId}`
    );
    return trainingSessionSchema.parse(data);
  },

  // Create training session
  async create(athleteId: string, input: TrainingSessionCreateInput): Promise<TrainingSession> {
    const data = await apiClient.post<TrainingSession>(
      `/athletes/${athleteId}/training-sessions`,
      input
    );
    return trainingSessionSchema.parse(data);
  },

  // Update training session
  async update(
    athleteId: string,
    sessionId: string,
    input: Partial<TrainingSessionCreateInput>
  ): Promise<TrainingSession> {
    const data = await apiClient.put<TrainingSession>(
      `/athletes/${athleteId}/training-sessions/${sessionId}`,
      input
    );
    return trainingSessionSchema.parse(data);
  },

  // Delete training session
  async delete(athleteId: string, sessionId: string): Promise<{ detail: string }> {
    const data = await apiClient.delete<{ detail: string }>(
      `/athletes/${athleteId}/training-sessions/${sessionId}`
    );
    return deleteResponseSchema.parse(data);
  },
};

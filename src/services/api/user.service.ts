import { UserStats } from '@/types/api/user.types';
import { apiClient } from './client';

export const userService = {
  async getUserStats(userId: string): Promise<UserStats> {
    return apiClient.get<UserStats>(`/users/stats/${userId}`);
  },
};

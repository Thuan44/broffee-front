import { apiClient } from './client';
import type { CoffeesResponse } from '@/types/api/coffee.types';

export const coffeeService = {
  async index(): Promise<CoffeesResponse> {
    return apiClient.get<CoffeesResponse>('/coffees');
  },

  async indexByUser(userId: string): Promise<CoffeesResponse> {
    return apiClient.get<CoffeesResponse>(`/coffees/user/${userId}`);
  },
};

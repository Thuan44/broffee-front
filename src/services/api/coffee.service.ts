import { apiClient } from './client';
import type { CoffeesResponse } from '@/types/api/coffee.types';

export const coffeeService = {
  async index(): Promise<CoffeesResponse> {
    return apiClient.get<CoffeesResponse>('/coffees');
  },

  async indexByUser(
    userId: string,
    options?: { page?: number; limit?: number; search?: string }
  ): Promise<CoffeesResponse> {
    return apiClient.get<CoffeesResponse>(
      `/coffees/user/${userId}${options?.page ? `?page=${options.page}` : ''}${options?.limit ? `&limit=${options.limit}` : ''}${options?.search ? `&search=${options.search}` : ''}`
    );
  },
};

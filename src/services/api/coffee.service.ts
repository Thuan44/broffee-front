import { apiClient } from './client';
import type { CoffeeResponse } from '@/types/api/coffee.types';

export const coffeeService = {
  async index(): Promise<CoffeeResponse> {
    return apiClient.get<CoffeeResponse>('/coffees');
  },
};

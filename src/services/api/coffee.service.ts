import { User } from '@/types/api/user.types';
import { apiClient } from './client';
import type {
  AddCoffeRequest,
  Coffee,
  CoffeesResponse,
  Theme,
  UpdateCoffeRequest,
} from '@/types/api/coffee.types';

export const coffeeService = {
  async index(): Promise<CoffeesResponse> {
    return apiClient.get<CoffeesResponse>('/coffees');
  },

  async indexByUser(
    userId: string,
    options?: {
      page?: number;
      limit?: number;
      search?: string;
      themes?: string;
    }
  ): Promise<CoffeesResponse> {
    const params = new URLSearchParams();
    if (options?.page) params.append('page', options.page.toString());
    if (options?.limit) params.append('limit', options.limit.toString());
    if (options?.search) params.append('search', options.search);
    if (options?.themes) params.append('themes', options.themes);

    const queryString = params.toString();
    return apiClient.get<CoffeesResponse>(
      `/coffees/user/${userId}${queryString ? `?${queryString}` : ''}`
    );
  },

  indexById(id: string): Promise<Coffee> {
    return apiClient.get<Coffee>(`/coffees/${id}`);
  },

  async create(data: AddCoffeRequest | FormData): Promise<Coffee> {
    const isForm = data instanceof FormData;
    return apiClient.post<Coffee>(
      '/coffees',
      data as unknown as unknown,
      isForm
    );
  },

  async update(
    id: string,
    data: UpdateCoffeRequest | FormData
  ): Promise<Coffee> {
    const isForm = data instanceof FormData;
    return apiClient.patch<Coffee>(
      `/coffees/${id}`,
      data as unknown as unknown,
      isForm
    );
  },

  async delete(id: string): Promise<void> {
    return apiClient.delete<void>(`/coffees/${id}`);
  },

  async indexThemes(): Promise<Theme[]> {
    return apiClient.get<Theme[]>(`/coffees/themes`);
  },

  async indexFriends(userId: string): Promise<User[]> {
    return apiClient.get<User[]>(`/users/friends/${userId}`);
  },

  async createFriend(
    userId: string,
    data: { friendUsername: string }
  ): Promise<User> {
    return apiClient.post<User>(`/users/friends/${userId}`, data);
  },

  async indexImagesByUser(userId: string): Promise<string[]> {
    return apiClient.get<string[]>(`/coffees/images/${userId}`);
  },

  async createTheme(data: { name: string; slug: string }): Promise<Theme> {
    return apiClient.post<Theme>('/coffees/themes', data);
  },
};

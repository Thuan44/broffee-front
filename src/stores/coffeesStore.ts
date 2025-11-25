import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { coffeeService } from '@/services/api/coffee.service';
import type {
  AddCoffeRequest,
  Coffee,
  CoffeesResponse,
  Theme,
  UpdateCoffeRequest,
} from '@/types/api/coffee.types';
import { User } from '@/types/api/user.types';
import { useAuthStore } from './authStore';

interface CoffeesState {
  coffees: Coffee[];
  coffeesByUser: Coffee[];
  total: number;
  page: number;
  limit: number;
  themes: Theme[];
  friends: User[];
  getCoffeesByUser: (
    userId: string,
    options?: {
      page?: number;
      limit?: number;
      search?: string;
      themes?: string;
    }
  ) => Promise<CoffeesResponse | null>;
  getAllCoffees: (options?: {
    page?: number;
    limit?: number;
    search?: string;
  }) => Promise<CoffeesResponse | null>;
  getCoffeeById: (id: string) => Promise<Coffee | null>;
  updateCoffee: (
    id: string,
    data: UpdateCoffeRequest | FormData
  ) => Promise<Coffee | null>;
  deleteCoffee: (id: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
  addCoffee: (data: AddCoffeRequest | FormData) => Promise<Coffee | null>;
  addFriend: (username: string) => Promise<User | null>;
  loadThemes: () => Promise<Theme[] | null>;
  createTheme: (data: { name: string; slug: string }) => Promise<Theme | null>;
  loadFriends: (userId: string) => Promise<User[] | null>;
  getImagesByUser: (userId: string) => Promise<string[] | null>;
  images: string[];
  clearError: () => void;
  resetState: () => void;
}

// Load initial state from localStorage
const loadInitialState = () => {
  return {
    coffees: [],
    coffeesByUser: [],
    total: 0,
    page: 1,
    limit: 9,
    themes: [],
    friends: [],
    images: [],
  };
};

const initialState = loadInitialState();

export const useCoffeeStore = create<CoffeesState>()(
  devtools(
    (set, get) => ({
      ...initialState,
      isLoading: false,
      error: null,

      resetState: () => {
        set({ ...initialState, isLoading: false, error: null });
      },

      getCoffeesByUser: async (
        userId: string,
        options?: {
          page?: number;
          limit?: number;
          search?: string;
          themes?: string;
        }
      ) => {
        set({ isLoading: true, error: null });
        try {
          const response = await coffeeService.indexByUser(userId, options);
          set({
            coffeesByUser: response.data,
            total: response.total,
            page: response.page,
            limit: response.limit,
            themes: response.available_themes,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          const message =
            error instanceof Error
              ? error.message
              : 'Erreur lors du chargement des cafés';
          set({
            isLoading: false,
            error: message,
          });
          throw error;
        }
      },

      getAllCoffees: async () => {
        set({ isLoading: true, error: null });
        try {
          const response = await coffeeService.index();
          set({
            coffees: response.data,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          const message =
            error instanceof Error
              ? error.message
              : 'Erreur lors du chargement des cafés';
          set({
            isLoading: false,
            error: message,
          });
          throw error;
        }
      },

      getCoffeeById: async (id: string): Promise<Coffee | null> => {
        set({ isLoading: true, error: null });
        try {
          const coffee = await coffeeService.indexById(id);
          set({ isLoading: false, error: null });
          return coffee;
        } catch (error) {
          const message =
            error instanceof Error
              ? error.message
              : 'Erreur lors du chargement du café';
          set({ isLoading: false, error: message });
          return null;
        }
      },

      addCoffee: async (
        data: AddCoffeRequest | FormData
      ): Promise<Coffee | null> => {
        set({ isLoading: true, error: null });
        try {
          const coffee = await coffeeService.create(data);
          await useAuthStore.getState().getUserStats();
          set({ isLoading: false, error: null });
          return coffee;
        } catch (error) {
          const message =
            error instanceof Error
              ? error.message
              : 'Erreur lors de la création du café';
          set({ isLoading: false, error: message });
          return null;
        }
      },

      updateCoffee: async (
        id: string,
        data: UpdateCoffeRequest | FormData
      ): Promise<Coffee | null> => {
        set({ isLoading: true, error: null });
        try {
          const coffee = await coffeeService.update(id, data);
          set({ isLoading: false, error: null });
          return coffee;
        } catch (error) {
          const message =
            error instanceof Error
              ? error.message
              : 'Erreur lors de la modification du café';
          set({ isLoading: false, error: message });
          return null;
        }
      },

      deleteCoffee: async (id: string): Promise<void> => {
        set({ isLoading: true, error: null });
        try {
          await coffeeService.delete(id);
          set({ isLoading: false, error: null });
        } catch (error) {
          const message =
            error instanceof Error
              ? error.message
              : 'Erreur lors de la suppression du café';
          set({ isLoading: false, error: message });
          throw error;
        }
      },

      loadThemes: async () => {
        set({ isLoading: true, error: null });
        try {
          const themes = await coffeeService.indexThemes();
          set({ themes, isLoading: false, error: null });
        } catch (error) {
          set({
            isLoading: false,
            error: 'Erreur lors du chargement des thèmes',
          });
        }
      },

      loadFriends: async (userId: string) => {
        set({ isLoading: true, error: null });
        try {
          const friends = await coffeeService.indexFriends(userId);
          set({ friends: friends, isLoading: false, error: null });
        } catch (error) {
          set({
            isLoading: false,
            error: 'Erreur lors du chargement des amis',
          });
        }
      },

      // create a new theme
      createTheme: async (data: { name: string; slug: string }) => {
        set({ isLoading: true, error: null });
        try {
          const theme = await coffeeService.createTheme(data);
          // append to current themes list
          const current = get().themes || [];
          set({ themes: [...current, theme], isLoading: false, error: null });
          return theme;
        } catch (error) {
          const message =
            error instanceof Error
              ? error.message
              : 'Erreur lors de la création du thème';
          set({ isLoading: false, error: message });
          throw error;
        }
      },

      getImagesByUser: async (userId: string) => {
        set({ isLoading: true, error: null });
        try {
          const images = await coffeeService.indexImagesByUser(userId);
          set({ images: images, isLoading: false, error: null });
        } catch (error) {
          set({
            isLoading: false,
            error: 'Erreur lors du chargement des images',
          });
        }
      },

      addFriend: async (username: string) => {
        set({ isLoading: true, error: null });
        try {
          const { user } = useAuthStore.getState();
          if (!user) throw new Error('Utilisateur non connecté');

          // send create friend request with username in payload (friendUsername)
          const created = await coffeeService.createFriend(user.id, {
            friendUsername: username,
          });

          // refresh friend list
          await get().loadFriends(user.id);

          set({ isLoading: false, error: null });
          return created;
        } catch (error) {
          const message =
            error instanceof Error
              ? error.message
              : "Erreur lors de l'ajout de l'ami";
          set({ isLoading: false, error: message });
          throw error;
        }
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    { name: 'CoffeeStore' }
  )
);

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { coffeeService } from '@/services/api/coffee.service';
import type { Coffee } from '@/types/api/coffee.types';

interface CoffeesState {
  coffees: Coffee[];
  coffeesByUser: Coffee[];
  getCoffeesByUser: (userId: string) => Promise<Coffee[]>;
  getAllCoffees: () => Promise<Coffee[]>;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
}

// Load initial state from localStorage
const loadInitialState = () => {
  return {
    coffees: [],
    coffeesByUser: [],
  };
};

const initialState = loadInitialState();

export const useCoffeeStore = create<CoffeesState>()(
  devtools(
    (set, get) => ({
      ...initialState,
      isLoading: false,
      error: null,

      getCoffeesByUser: async (userId: string) => {
        set({ isLoading: true, error: null });
        try {
          const response = await coffeeService.indexByUser(userId);
          set({
            coffeesByUser: response,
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
            coffees: response,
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

      clearError: () => {
        set({ error: null });
      },
    }),
    { name: 'CoffeeStore' }
  )
);

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { coffeeService } from '@/services/api/coffee.service';
import type { Coffee } from '@/types/api/coffee.types';

interface CoffeesState {
  coffees: Coffee[];
  getCoffees: () => Promise<Coffee[]>;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
}

// Load initial state from localStorage
const loadInitialState = () => {
  return {
    coffees: [],
  };
};

const initialState = loadInitialState();

export const useCoffeeStore = create<CoffeesState>()(
  devtools(
    (set, get) => ({
      ...initialState,
      isLoading: false,
      error: null,

      getCoffees: async () => {
        set({ isLoading: true, error: null });
        try {
          const response = await coffeeService.index();
          set({
            coffees: response.coffees,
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

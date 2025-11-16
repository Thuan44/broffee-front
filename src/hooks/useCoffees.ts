import { useCoffeeStore } from '@/stores/coffeesStore';

export function useCoffees() {
  const {
    coffeesByUser,
    getCoffeesByUser,
    isLoading,
    error,
    clearError,
    total,
    limit,
    themes,
  } = useCoffeeStore();

  return {
    coffeesByUser,
    getCoffeesByUser,
    isLoading,
    error,
    clearError,
    total,
    limit,
    themes,
  };
}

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
  } = useCoffeeStore();

  return {
    coffeesByUser,
    getCoffeesByUser,
    isLoading,
    error,
    clearError,
    total,
    limit,
  };
}

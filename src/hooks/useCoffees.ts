import { useCoffeeStore } from '@/stores/coffeesStore';

export function useCoffees() {
  const {
    coffeesByUser,
    getCoffeesByUser,
    addCoffee,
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
    addCoffee,
    isLoading,
    error,
    clearError,
    total,
    limit,
    themes,
  };
}

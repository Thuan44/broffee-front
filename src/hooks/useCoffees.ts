import { useCoffeeStore } from '@/stores/coffeesStore';

export function useCoffees() {
  const {
    coffeesByUser,
    getCoffeesByUser,
    addCoffee,
    loadThemes,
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
    loadThemes,
    isLoading,
    error,
    clearError,
    total,
    limit,
    themes,
  };
}

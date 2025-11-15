import { useCoffeeStore } from '@/stores/coffeesStore';

export function useCoffees() {
  const { coffeesByUser, getCoffeesByUser, isLoading, error, clearError } =
    useCoffeeStore();

  return {
    coffeesByUser,
    getCoffeesByUser,
    isLoading,
    error,
    clearError,
  };
}

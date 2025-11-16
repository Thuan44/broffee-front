import { useCoffeeStore } from '@/stores/coffeesStore';

export function useCoffees() {
  const {
    coffeesByUser,
    getCoffeesByUser,
    addCoffee,
    getCoffeeById,
    loadThemes,
    loadConnectedUsers,
    isLoading,
    error,
    clearError,
    total,
    limit,
    themes,
    connectedUsers,
  } = useCoffeeStore();

  return {
    coffeesByUser,
    getCoffeesByUser,
    addCoffee,
    getCoffeeById,
    loadThemes,
    loadConnectedUsers,
    isLoading,
    error,
    clearError,
    total,
    limit,
    themes,
    connectedUsers,
  };
}

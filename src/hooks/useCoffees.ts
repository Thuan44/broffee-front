import { useCoffeeStore } from '@/stores/coffeesStore';

export function useCoffees() {
  const {
    coffeesByUser,
    getCoffeesByUser,
    addCoffee,
    updateCoffee,
    getCoffeeById,
    loadThemes,
    loadConnectedUsers,
    deleteCoffee,
    isLoading,
    error,
    clearError,
    total,
    limit,
    themes,
    connectedUsers,
    getImagesByUser,
    images,
  } = useCoffeeStore();

  return {
    coffeesByUser,
    getCoffeesByUser,
    addCoffee,
    updateCoffee,
    getCoffeeById,
    loadThemes,
    loadConnectedUsers,
    deleteCoffee,
    isLoading,
    error,
    clearError,
    total,
    limit,
    themes,
    connectedUsers,
    getImagesByUser,
    images,
  };
}

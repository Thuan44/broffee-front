import { useCoffeeStore } from '@/stores/coffeesStore';

export function useCoffees() {
  const {
    coffeesByUser,
    getCoffeesByUser,
    addCoffee,
    addFriend,
    updateCoffee,
    getCoffeeById,
    loadThemes,
    createTheme,
    loadFriends,
    deleteCoffee,
    isLoading,
    error,
    clearError,
    total,
    limit,
    themes,
    friends,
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
    createTheme,
    loadFriends,
    deleteCoffee,
    isLoading,
    error,
    clearError,
    total,
    limit,
    themes,
    friends,
    getImagesByUser,
    images,
    addFriend,
  };
}

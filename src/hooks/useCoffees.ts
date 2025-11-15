import { useEffect } from 'react';
import { useCoffeeStore } from '@/stores/coffeesStore';
import { useAuthStore } from '@/stores/authStore';

export function useCoffees() {
  const { coffeesByUser, getCoffeesByUser, isLoading, error, clearError } =
    useCoffeeStore();
  const { user } = useAuthStore();

  useEffect(() => {
    if (user) {
      getCoffeesByUser(user.id);
    }
  }, [getCoffeesByUser, user]);

  return {
    coffeesByUser,
    isLoading,
    error,
    refetch: getCoffeesByUser,
    clearError,
  };
}

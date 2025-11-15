import { useEffect } from 'react';
import { useCoffeeStore } from '@/stores/coffeesStore';

export function useCoffees() {
  const { coffees, getCoffees, isLoading, error, clearError } =
    useCoffeeStore();

  useEffect(() => {
    getCoffees();
  }, [getCoffees]);

  return {
    coffees,
    isLoading,
    error,
    refetch: getCoffees,
    clearError,
  };
}

import { Layout } from '@/components/layout/Layout';
import { useCoffeeStore } from '../../stores/coffeesStore';
import { useEffect } from 'react';

export default function CoffeeListingPage() {
  const { getCoffees } = useCoffeeStore();

  useEffect(() => {
    getCoffees();
  }, [getCoffees]);

  return (
    <Layout>
      <div className="page-container container">
        <h1 className="font-jakarta text-3xl font-bold">Liste des cafés</h1>
      </div>
    </Layout>
  );
}

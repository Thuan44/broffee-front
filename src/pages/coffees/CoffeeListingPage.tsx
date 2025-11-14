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
        <h3 className="text-2xl font-bold">Liste des cafés</h3>
      </div>
    </Layout>
  );
}

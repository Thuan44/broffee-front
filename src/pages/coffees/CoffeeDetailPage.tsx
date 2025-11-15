import { Layout } from '@/components/layout/Layout';
import { useParams } from 'react-router-dom';

export default function CoffeeDetailPage() {
  const { id } = useParams();

  return (
    <Layout>
      <div className="page-container container">
        <h1>Détails du café {id}</h1>
      </div>
    </Layout>
  );
}

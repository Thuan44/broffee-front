import { Layout } from '@/components/layout/Layout';

export default function DashboardPage() {
  return (
    <Layout headerProps={{ title: 'Tableau de bord' }}>
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold">Bienvenue sur Broffee</h2>
        <p className="mt-4 text-gray-600">
          Votre tableau de bord sera disponible ici.
        </p>
      </div>
    </Layout>
  );
}

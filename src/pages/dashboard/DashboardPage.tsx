import { Link, useNavigate } from 'react-router-dom';
import { Plus, ArrowRight, Image } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { CustomLink } from '@/components/ui/custom-link';

interface StatCardProps {
  value: string;
  label: string;
}

function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="border-primary/25 flex flex-col items-center justify-center rounded-lg border-1 bg-white/25 p-6 lg:h-[300px]">
      <span className="text-4xl font-bold text-black lg:text-6xl">{value}</span>
      <span className="mt-2 text-center text-sm text-black lg:text-lg">
        {label}
      </span>
    </div>
  );
}

interface ActionButtonProps {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}

function ActionButton({ label, icon, onClick }: ActionButtonProps) {
  return (
    <button
      onClick={onClick}
      className="bg-primary hover:bg-primary/90 col-span-4 flex w-full cursor-pointer items-center justify-between rounded-md p-16 text-left transition-colors md:col-span-2"
    >
      <span className="text-base font-medium text-white">{label}</span>
      <div className="text-white">{icon}</div>
    </button>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="page-container container mx-auto px-4 py-6">
        <div className="flex flex-col gap-32">
          <div className="mb-8 flex justify-center">
            <CustomLink
              to="/ajouter-cafe"
              variant="primary"
              size="lg"
              className="flex gap-8 rounded-md p-8 text-sm"
            >
              <Plus className="size-16" /> Ajouter un café
            </CustomLink>
          </div>

          <div className="mb-8 grid grid-cols-2 gap-16 lg:grid-cols-4">
            <StatCard value="46" label="cafés" />
            <StatCard value="13" label="lieux" />
            <StatCard value="87h" label="passées" />
            <StatCard value="17" label="sujets abordés" />
          </div>

          <div className="grid grid-cols-4 gap-16">
            <ActionButton
              label="Tous les cafés"
              icon={<ArrowRight className="h-5 w-5" />}
              onClick={() => navigate('/cafes')}
            />
            <ActionButton
              label="Galerie de photos"
              icon={<Image className="h-5 w-5" />}
              onClick={() => navigate('/gallery')}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}

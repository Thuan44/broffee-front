import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import {
  Plus,
  Image,
  Coffee,
  MapPinHouse,
  Timer,
  MessagesSquare,
} from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { CustomLink } from '@/components/ui/custom-link';

interface Stat {
  value: string | number;
  slug: string;
}

function StatCard({ value, slug }: Stat) {
  const icons = {
    coffee: {
      icon: Coffee,
      label: 'cafés pris',
    },
    locations: {
      icon: MapPinHouse,
      label: 'lieux visités',
    },
    hours_spent: {
      icon: Timer,
      label: 'heures passées',
    },
    themes: {
      icon: MessagesSquare,
      label: 'sujets abordés',
    },
  };

  const IconComponent = icons?.[slug as keyof typeof icons]?.icon;
  const label = icons?.[slug as keyof typeof icons]?.label;
  const numericValue =
    typeof value === 'number'
      ? value
      : Number.isNaN(Number(value))
        ? undefined
        : Number(value);
  const [displayValue, setDisplayValue] = useState(
    numericValue !== undefined ? 0 : value
  );

  useEffect(() => {
    if (numericValue === undefined) {
      setDisplayValue(value);
      return;
    }

    let frameId: number;
    const duration = 1000;
    const start = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      const nextValue = Math.round(numericValue * progress);
      setDisplayValue(nextValue);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
    };
  }, [numericValue, value]);

  return (
    <div className="border-primary/25 relative flex flex-col items-center justify-center rounded-lg border-1 bg-white/25 p-6 lg:h-[300px]">
      {IconComponent && (
        <IconComponent className="text-primary absolute top-16 left-16 size-24" />
      )}
      <span className="text-4xl font-bold text-black lg:text-6xl">
        {displayValue}
      </span>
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
      className="bg-primary hover:bg-primary/90 col-span-4 flex h-11 w-full cursor-pointer items-center justify-between rounded-md p-8 text-left transition-colors md:col-span-2"
    >
      <span className="text-base text-sm font-medium text-white">{label}</span>
      <div className="text-white">{icon}</div>
    </button>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, stats } = useAuthStore();

  return (
    <Layout>
      <div className="page-container container">
        <div className="flex flex-col gap-16">
          <div className="mb-16 flex w-full flex-col">
            <h3 className="title-1 mb-8 text-center">
              Bonjour{' '}
              {user && (
                <span className="border-secondary/10 bg-secondary/10 rounded-sm border-1 px-8 py-4">
                  {user.username}
                </span>
              )}
            </h3>
            <p className="text-center text-sm text-gray-500">
              Un bon café, un bon ami. Le reste peut attendre.
            </p>
          </div>
          <div className="mb-8 flex justify-center">
            <CustomLink
              to="/ajouter-cafe"
              variant="secondary"
              size="lg"
              className="flex gap-8 rounded-md p-8 text-sm"
            >
              <Plus className="size-5" /> Ajouter un café
            </CustomLink>
          </div>

          <div className="mb-8 grid grid-cols-2 gap-16 lg:grid-cols-4">
            <StatCard value={stats?.total_coffees || '0'} slug="coffee" />
            <StatCard value={stats?.total_locations || '0'} slug="locations" />
            <StatCard
              value={Math.round(stats?.total_hours_spent || 0)}
              slug="hours_spent"
            />
            <StatCard value={stats?.total_themes || '0'} slug="themes" />
          </div>

          <div className="grid grid-cols-4 gap-16">
            <ActionButton
              label="Tous les cafés"
              icon={<Coffee className="h-5 w-5" />}
              onClick={() => navigate('/cafes')}
            />
            <ActionButton
              label="Galerie de photos"
              icon={<Image className="h-5 w-5" />}
              onClick={() => navigate('/galerie')}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}

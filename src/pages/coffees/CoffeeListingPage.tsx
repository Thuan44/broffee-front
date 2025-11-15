import { Layout } from '@/components/layout/Layout';
import { useCoffees } from '@/hooks/useCoffees';
import { CoffeeCard } from '@/components/coffees/CoffeeCard';
import { SearchBar } from '@/components/ui/searchbar';
import { Badge } from '@/components/ui/badge';
import { useEffect, useState } from 'react';
import type { Coffee } from '@/types/api/coffee.types';
import { useAuthStore } from '@/stores/authStore';

const THEMES = [
  'Religion',
  'Science',
  'IA',
  'Dev Web',
  'Politique',
  'Géopolitique',
  'Technologie',
  'Société',
] as const;

export default function CoffeeListingPage() {
  const {
    coffeesByUser: coffees,
    getCoffeesByUser,
    isLoading,
    error,
  } = useCoffees();
  const { user } = useAuthStore();
  const [activeBadge, setActiveBadge] = useState<string | null>(null);
  const [search, setSearch] = useState<string>('');
  const [page, setPage] = useState<number>(1);

  const handleSearch = (value: string) => {
    setSearch(value);
  };

  const handleBadgeClick = (badge: string) => {
    setActiveBadge(activeBadge === badge ? null : badge);
    console.log(badge);
  };

  useEffect(() => {
    if (user) {
      getCoffeesByUser(user.id, { search, page: 1 });
    }
  }, [getCoffeesByUser, user, search]);

  return (
    <Layout>
      <div className="page-container container">
        <div className="flex flex-col gap-16 lg:items-center">
          <div className="mb-16 flex w-full flex-col">
            <h3 className="title-1 mb-8 text-center">Vos cafés</h3>
            <p className="text-center text-sm text-gray-500">
              Voici la liste de tous les cafés que vous avez pris
            </p>
          </div>
          <div className="mb-8">
            <SearchBar
              onSearch={handleSearch}
              placeholder="Rechercher un café..."
              className="lg:w-[500px]"
            />
          </div>
          <div className="relative mb-8">
            <div className="overflow-x-auto [mask-image:linear-gradient(to_right,black_calc(100%-64px),transparent)] [webkit-mask-image:linear-gradient(to_right,black_calc(100%-64px),transparent)] lg:[mask-image:none] lg:[webkit-mask-image:none]">
              <div className="flex gap-3">
                {THEMES.map((theme) => (
                  <Badge
                    key={theme}
                    active={activeBadge === theme}
                    onClick={() => handleBadgeClick(theme)}
                  >
                    {theme}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          {isLoading ? (
            <div className="mt-60 flex items-center justify-center">
              <div className="border-primary inline-block h-32 w-32 animate-spin rounded-full border-4 border-solid border-r-transparent"></div>
            </div>
          ) : coffees.length > 0 ? (
            <div className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-3">
              {coffees.map((coffee: Coffee) => (
                <CoffeeCard key={coffee.id} coffee={coffee} />
              ))}
            </div>
          ) : (
            <div className="mt-60 flex items-center justify-center">
              <p className="text-lg text-gray-500">Aucun café trouvé</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

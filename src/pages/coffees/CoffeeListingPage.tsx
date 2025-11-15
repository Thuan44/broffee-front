import { Layout } from '@/components/layout/Layout';
import { useCoffees } from '@/hooks/useCoffees';
import { CoffeeCard } from '@/components/coffees/CoffeeCard';
import { SearchBar } from '@/components/ui/searchbar';
import { Badge } from '@/components/ui/badge';
import { Pagination } from '@/components/ui/pagination';
import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Coffee } from '@/types/api/coffee.types';
import { useAuthStore } from '@/stores/authStore';

const THEMES = [
  { slug: 'religion', name: 'Religion' },
  { slug: 'science', name: 'Science' },
  { slug: 'ia', name: 'IA' },
  { slug: 'devweb', name: 'Dev Web' },
  { slug: 'politique', name: 'Politique' },
  { slug: 'geopolitique', name: 'Géopolitique' },
  { slug: 'technologie', name: 'Technologie' },
  { slug: 'societe', name: 'Société' },
] as const;

export default function CoffeeListingPage() {
  const {
    coffeesByUser: coffees,
    getCoffeesByUser,
    isLoading,
    error,
    total,
    limit,
  } = useCoffees();
  const { user } = useAuthStore();
  const { page: pageParam } = useParams<{ page?: string }>();
  const navigate = useNavigate();
  const [selectedThemes, setSelectedThemes] = useState<string[]>([]);
  const [search, setSearch] = useState<string>('');
  const [themes, setThemes] = useState<string[]>([]);

  const parsePageParam = (): number => {
    if (!pageParam) return 1;
    const parsed = parseInt(pageParam, 10);
    if (isNaN(parsed) || parsed < 1) return 1;
    return parsed;
  };

  const currentPage = parsePageParam();
  const totalPages = limit > 0 ? Math.ceil(total / limit) : 1;

  const handleSearch = (value: string) => {
    setSearch(value);
    if (search && currentPage !== 1) {
      navigate('/cafes');
    }
  };

  const handleBadgeClick = (themeSlug: string | null) => {
    if (themeSlug === null) {
      setSelectedThemes([]);
      setThemes([]);
    } else {
      setSelectedThemes((prev) => {
        if (prev.includes(themeSlug)) {
          const newSelected = prev.filter((slug) => slug !== themeSlug);
          setThemes(newSelected);
          return newSelected;
        } else {
          const newSelected = [...prev, themeSlug];
          setThemes(newSelected);
          return newSelected;
        }
      });
    }
    if (currentPage !== 1) {
      navigate('/cafes');
    }
  };

  const handlePageChange = useCallback(
    (newPage: number) => {
      if (newPage === 1) {
        navigate('/cafes');
      } else {
        navigate(`/cafes/${newPage}`);
      }
    },
    [navigate]
  );

  useEffect(() => {
    // If the current page is greater than the total pages, redirect to the last page
    if (totalPages > 0 && currentPage > totalPages && currentPage > 1) {
      const validPage = Math.min(currentPage, totalPages);
      handlePageChange(validPage);
      return;
    }

    if (!user) return;

    getCoffeesByUser(user.id, {
      search,
      page: currentPage,
      limit: 9,
      ...(themes.length > 0 && { themes: themes.join(',') }),
    });
  }, [user, search, themes, currentPage, totalPages, handlePageChange]);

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
            <div className="hide-scrollbar overflow-x-auto [mask-image:linear-gradient(to_right,black_calc(100%-64px),transparent)] [webkit-mask-image:linear-gradient(to_right,black_calc(100%-64px),transparent)] lg:[mask-image:none] lg:[webkit-mask-image:none]">
              <div className="flex gap-3">
                <Badge
                  active={selectedThemes.length === 0}
                  onClick={() => handleBadgeClick(null)}
                >
                  Tous
                </Badge>
                {THEMES.map((theme) => (
                  <Badge
                    key={theme.slug}
                    active={selectedThemes.includes(theme.slug)}
                    onClick={() => handleBadgeClick(theme.slug)}
                    className="min-w-[50px] flex-shrink-0"
                  >
                    {theme.name}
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
          {!isLoading && coffees.length > 0 && totalPages > 1 && (
            <div className="mt-16">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

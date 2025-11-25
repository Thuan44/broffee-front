import { Layout } from '@/components/layout/Layout';
import { useParams } from 'react-router-dom';
import { useCoffees } from '@/hooks/useCoffees';
import { Star, MapPin, Calendar, Clock, SquarePen } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { useEffect } from 'react';
import { Coffee } from '@/types/api/coffee.types';
import { CustomLink } from '@/components/ui/custom-link';
import { User } from '@/types/api/user.types';
import { env } from '@/config/env';

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  };
  return date.toLocaleDateString('fr-FR', options);
}

function formatTime(timeString: string): string {
  return timeString.slice(0, 5);
}

export default function CoffeeDetailPage() {
  const { id } = useParams();
  const [coffee, setCoffee] = useState<Coffee | null>(null);
  const { getCoffeeById, isLoading, friends } = useCoffees();
  const [friend, setFriend] = useState<User | null>(null);
  const apiUrl = env.API_BASE_URL;

  useEffect(() => {
    if (friends?.length > 0) {
      const friend = friends.find(
        (user: User) =>
          user.id === coffee?.user_one_id || user.id === coffee?.user_two_id
      );
      setFriend(friend || null);
    }
  }, [friends, coffee]);

  useEffect(() => {
    if (!id) return;

    const fetchCoffee = async () => {
      const coffee = await getCoffeeById(id);
      setCoffee(coffee);
    };

    fetchCoffee();
  }, [getCoffeeById, id]);

  if (isLoading) {
    return (
      <Layout>
        <div className="page-container container">
          <div className="mt-60 flex items-center justify-center">
            <div className="border-primary inline-block h-32 w-32 animate-spin rounded-full border-4 border-solid border-r-transparent"></div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!coffee) {
    return (
      <Layout>
        <div className="page-container container">
          <div className="mt-60 flex items-center justify-center">
            <p className="text-lg text-gray-500">Café introuvable</p>
          </div>
        </div>
      </Layout>
    );
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`size-5 ${
          index < rating
            ? 'fill-yellow-400 text-yellow-400'
            : 'fill-gray-300 text-gray-300'
        }`}
      />
    ));
  };

  const getImageUrl = (imagePath: string) => {
    const envMode = env.ENV;
    if (imagePath.startsWith('http') || imagePath.startsWith('/')) {
      return imagePath;
    }
    return envMode === 'production' ? imagePath : `${apiUrl}/${imagePath}`;
  };

  return (
    <Layout>
      <div className="flex flex-col">
        <div className="relative h-[300px] w-full overflow-hidden lg:h-[400px]">
          <div className="absolute top-1/2 left-[10px] z-20 container flex h-[calc(100%-80px)] w-[calc(100%-20px)] -translate-y-1/2 flex-col justify-between gap-12 lg:left-[20px] lg:left-[40px]">
            <h1 className="text-2xl font-bold text-white lg:text-3xl">
              {coffee.title}
            </h1>
            {coffee.summary && (
              <>
                <p className="hidden text-base text-sm leading-relaxed text-white lg:block lg:text-lg">
                  {coffee.summary}
                </p>
                <p className="text-base text-sm leading-relaxed text-white lg:hidden lg:text-lg">
                  {coffee.summary.slice(0, 200)}
                  {coffee.summary.length > 200 && '...'}
                </p>
              </>
            )}
            <div>
              {coffee.themes && coffee.themes.length > 0 && (
                <div className="flex flex-wrap gap-8">
                  {coffee.themes.map((theme) => (
                    <Badge
                      key={theme.id}
                      className="min-w-[50px] border border-gray-200 bg-white/95 text-black hover:bg-white"
                    >
                      {theme.name}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
          <img
            src={
              coffee.image
                ? getImageUrl(coffee.image)
                : 'https://picsum.photos/800'
            }
            alt={coffee.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 to-black/80" />
        </div>

        <div className="page-container container">
          <div className="flex flex-col gap-32">
            <div className="relative flex flex-col gap-12 rounded-lg border border-gray-200 bg-white/50 p-16">
              <div className="absolute top-16 right-16 flex items-center gap-4">
                {renderStars(coffee.rating || 0)}
              </div>

              {coffee.location && (
                <div className="flex items-center gap-4">
                  <MapPin className="size-5 text-gray-600" />
                  <span className="text-sm text-black lg:text-base">
                    {coffee.location}
                  </span>
                </div>
              )}

              <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
                <div className="flex items-center gap-4">
                  <Calendar className="size-5 text-gray-600" />
                  <span className="text-sm text-black lg:text-base">
                    {formatDate(coffee.date)}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <Clock className="size-5 text-gray-600" />
                  <span className="text-sm text-black lg:text-base">
                    De {formatTime(coffee.start_time)} à{' '}
                    {formatTime(coffee.end_time)}
                  </span>
                </div>
              </div>
              {friend && (
                <div className="flex items-center gap-4 text-sm lg:text-base">
                  avec <span className="font-bold">{friend?.username}</span>
                </div>
              )}
              <CustomLink
                to={`/modifier-cafe/${id}`}
                variant="ghost"
                className="absolute right-16 bottom-4 px-0"
              >
                <SquarePen className="size-5" />
              </CustomLink>
            </div>

            {coffee.complete_note && (
              <div className="flex flex-col gap-12">
                <p className="text-base leading-relaxed whitespace-pre-wrap text-black lg:text-lg">
                  {coffee.complete_note}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

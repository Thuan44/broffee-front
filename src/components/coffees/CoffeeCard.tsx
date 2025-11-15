import { Star } from 'lucide-react';
import type { Coffee } from '@/types/api/coffee.types';

interface CoffeeCardProps {
  coffee: Coffee;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  };
  return date.toLocaleDateString('fr-FR', options);
}

export function CoffeeCard({ coffee }: CoffeeCardProps) {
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

  return (
    <div className="border-primary/25 flex flex-col overflow-hidden rounded-lg border-1 bg-white/25 shadow-sm">
      <div className="relative h-[200px] w-full overflow-hidden lg:h-[250px]">
        <img
          src={coffee.image || 'https://picsum.photos/800'}
          alt={coffee.title}
          className="h-full w-full object-cover"
        />
        <div className="bg-primary/20 h-full w-full" />
        {coffee.location && (
          <div className="absolute top-8 right-8 rounded-md bg-white/95 px-8 py-4">
            <span className="text-sm font-medium text-black">
              {coffee.location}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-12 p-16">
        <h3 className="text-lg font-bold text-black lg:text-xl">
          {coffee.title}
        </h3>
        <div className="flex items-center gap-4">
          {renderStars(coffee.rating)}
        </div>
        <p className="text-sm leading-relaxed text-black lg:text-base">
          {coffee.summary?.slice(0, 200) +
            (coffee.summary?.length > 200 ? '...' : '') ||
            coffee.complete_note?.slice(0, 200) +
              (coffee.complete_note?.length > 200 ? '...' : '') ||
            '...'}
        </p>
        <div className="mt-auto flex justify-end">
          <span className="text-xs text-gray-500 lg:text-sm">
            {formatDate(coffee.date)}
          </span>
        </div>
      </div>
    </div>
  );
}

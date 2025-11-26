import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { env } from '@/config/env';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getImageUrl(imagePath: string) {
  const apiUrl = env.API_BASE_URL;
  const envMode = env.ENV;
  if (!imagePath) return imagePath;
  if (imagePath.startsWith('http') || imagePath.startsWith('/'))
    return imagePath;
  return envMode === 'production' ? imagePath : `${apiUrl}/${imagePath}`;
}

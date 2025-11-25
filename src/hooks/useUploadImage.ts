import { useState } from 'react';

interface UseUploadImageOptions {
  allowedTypes?: string[];
  maxSize?: number;
}

interface UseUploadImageReturn {
  selectedImage: File | null;
  imageError: string | null;
  imagePreview: string | null;
  handleImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  resetImage: () => void;
}

const DEFAULT_ALLOWED_TYPES = [
  'image/png',
  'image/webp',
  'image/avif',
  'image/jpeg',
  'image/jpg',
];

const DEFAULT_MAX_SIZE = 2 * 1024 * 1024;

export function useUploadImage(
  options: UseUploadImageOptions = {}
): UseUploadImageReturn {
  const { allowedTypes = DEFAULT_ALLOWED_TYPES, maxSize = DEFAULT_MAX_SIZE } =
    options;

  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setSelectedImage(null);
      setImagePreview(null);
      setImageError(null);
      return;
    }

    if (!allowedTypes.includes(file.type)) {
      setImageError(
        'Format non supporté. Veuillez sélectionner une image PNG, WebP, AVIF ou JPG.'
      );
      setSelectedImage(null);
      setImagePreview(null);
      return;
    }

    if (file.size > maxSize) {
      setImageError("La taille de l'image ne doit pas dépasser 2 Mo.");
      setSelectedImage(null);
      setImagePreview(null);
      return;
    }

    setImageError(null);
    setSelectedImage(file);

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const resetImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setImageError(null);
  };

  return {
    selectedImage,
    imageError,
    imagePreview,
    handleImageChange,
    resetImage,
  };
}

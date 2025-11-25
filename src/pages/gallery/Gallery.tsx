import { Layout } from '@/components/layout/Layout';
import { useCoffees } from '@/hooks/useCoffees';
import { env } from '@/config/env';
import { useAuthStore } from '@/stores/authStore';
import { useEffect, useState } from 'react';

export default function Gallery() {
  const { getImagesByUser, images } = useCoffees();
  const { user } = useAuthStore();
  const apiUrl = env.API_BASE_URL;

  useEffect(() => {
    const fetchImages = async () => {
      if (!user?.id) return;
      await getImagesByUser(user.id);
    };
    fetchImages();
  }, [user?.id, getImagesByUser]);

  return (
    <Layout>
      <div className="page-container container">
        <div className="flex flex-col gap-16">
          <div className="mb-16">
            <h1 className="title-1 text-center">Vos cafés en image</h1>
            <p className="text-center text-sm text-gray-500">
              Un simple café partagé devient l’image la plus précieuse de
              l’amitié.
            </p>
          </div>
          {images?.length > 0 && (
            <div className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-3">
              {images.map(
                (image: string) =>
                  image && (
                    <div
                      key={image}
                      className="h-[300px] w-full overflow-hidden rounded-md lg:h-[450px]"
                    >
                      <img
                        src={apiUrl + image}
                        alt="Galerie"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )
              )}
            </div>
          )}
          {images?.length === 0 && (
            <p className="text-center text-gray-500">
              Aucune image de café disponible. Ajoutez des cafés avec des images
              pour les voir ici.
            </p>
          )}
        </div>
      </div>
    </Layout>
  );
}

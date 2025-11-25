import React, { useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { useCoffees } from '@/hooks/useCoffees';
import { Layout } from '@/components/layout/Layout';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table';

export default function UsersPage() {
  const { user } = useAuthStore();
  const { friends, loadFriends, isLoading } = useCoffees();

  useEffect(() => {
    if (!user?.id) return;
    if (friends.length > 0) return; // already loaded

    void loadFriends(user.id);
  }, [user?.id, loadFriends, friends.length]);

  return (
    <Layout>
      <div className="page-container container">
        <div className="p-4">
          <h1 className="text-2xl font-semibold mb-4">Mes amis</h1>

          <div className="bg-white/70 rounded-lg overflow-hidden border border-gray-100/60 p-16 w-fit">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="first:rounded-tl-lg">Nom</TableHead>
                  <TableHead className="last:rounded-tr-lg">Identifiant</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {isLoading && (
                  <TableRow>
                    <TableCell colSpan={2} className="text-center">
                      Chargement...
                    </TableCell>
                  </TableRow>
                )}

                {!isLoading && friends.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={2} className="text-center text-sm text-gray-500 py-6">
                      Vous n'avez pas d'amis pour le moment.
                    </TableCell>
                  </TableRow>
                )}

                {friends.map((f) => (
                  <TableRow key={f.id} className="border-t border-gray-100/60 last:border-b last:border-gray-100/60">
                    <TableCell className="flex items-center gap-3">
                      {f.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={f.avatar} alt={f.username} className="h-8 w-8 rounded-full object-cover" />
                      ) : (
                        <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-xs text-gray-600">
                          {f.username?.slice(0, 1).toUpperCase()}
                        </div>
                      )}
                      <div className="text-sm font-medium">{f.username}</div>
                    </TableCell>
                    <TableCell>{f.id}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </Layout>
  );
}

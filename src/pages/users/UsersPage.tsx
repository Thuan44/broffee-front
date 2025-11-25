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
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

export default function UsersPage() {
  const { user } = useAuthStore();
  const { friends, loadFriends, isLoading, addFriend } = useCoffees();

  useEffect(() => {
    if (!user?.id) return;
    if (friends.length > 0) return; // already loaded

    void loadFriends(user.id);
  }, [user?.id, loadFriends, friends.length]);

  const [showForm, setShowForm] = useState(false);
  const [usernameToAdd, setUsernameToAdd] = useState('');
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleAddFriend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!usernameToAdd.trim())
      return setFormError("Le nom d'utilisateur est requis");

    try {
      setFormError(null);
      setFormLoading(true);
      await addFriend(usernameToAdd.trim());
      setUsernameToAdd('');
      setShowForm(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <Layout>
      <div className="page-container container">
        <div className="p-4">
          <h1 className="mb-4 text-2xl font-semibold">Mes amis</h1>

          <div className="w-fit overflow-hidden rounded-lg border border-gray-100/60 bg-white/70 p-16">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="first:rounded-tl-lg">Nom</TableHead>
                  <TableHead className="last:rounded-tr-lg">
                    Identifiant
                  </TableHead>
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
                    <TableCell
                      colSpan={2}
                      className="py-6 text-center text-sm text-gray-500"
                    >
                      Vous n'avez pas d'amis pour le moment.
                    </TableCell>
                  </TableRow>
                )}

                {friends.map((f) => (
                  <TableRow
                    key={f.id}
                    className="border-t border-gray-100/60 last:border-b last:border-gray-100/60"
                  >
                    <TableCell className="flex items-center gap-3">
                      {f.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={f.avatar}
                          alt={f.username}
                          className="h-8 w-8 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-xs text-gray-600">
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

          <div className="mt-6 mb-8 flex max-w-xl items-start justify-between gap-8">
            <Button
              variant="secondary"
              size="lg"
              className="flex gap-8 rounded-md p-8 text-sm"
              onClick={() => setShowForm((s) => !s)}
            >
              Ajouter un ami
            </Button>
          </div>

          {showForm && (
            <form onSubmit={handleAddFriend} className="w-full max-w-sm">
              <div className="flex flex-col items-end gap-8 lg:flex-row lg:items-center">
                <Input
                  placeholder="Nom d'utilisateur"
                  value={usernameToAdd}
                  onChange={(e) => setUsernameToAdd(e.target.value)}
                />
                <div className="flex gap-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={formLoading}
                  >
                    {formLoading ? '...' : 'Valider'}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="md"
                    onClick={() => setShowForm(false)}
                  >
                    Annuler
                  </Button>
                </div>
              </div>

              {formError && (
                <div className="mt-2 text-sm text-red-600">{formError}</div>
              )}
            </form>
          )}
        </div>
      </div>
    </Layout>
  );
}

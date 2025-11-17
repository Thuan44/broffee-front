import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { registerSchema, type RegisterFormData } from '@/utils/validators';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Layout } from '@/components/layout/Layout';
import { Lock } from 'lucide-react';

export default function RegisterPage() {
  const navigate = useNavigate();
  const {
    register: registerUser,
    isLoading,
    error,
    clearError,
  } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    clearError();
    try {
      // TODO: Implement registration
      // await registerUser(data);
      // navigate('/');
    } catch (err) {
      // Error is handled by the store
    }
  };

  return (
    <Layout headerProps={{ hide: true }}>
      <div className="bg-background flex min-h-screen items-center justify-center px-8 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-sm">
          <div className="mb-6 flex justify-center">
            <img
              src="/images/logo-broffee-full.png"
              alt="Broffee"
              className="h-[100px] w-auto"
            />
          </div>
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="title-1 lg:mb-8">Inscription</CardTitle>
              <CardDescription>
                Créez un compte pour commencer à explorer les cafés
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="relative flex cursor-not-allowed flex-col gap-16"
              >
                <div className="absolute top-1/2 left-1/2 z-20 flex h-[calc(100%+30px)] w-[calc(100%+30px)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md bg-black/60 backdrop-blur-[2px]">
                  <div className="flex flex-col items-center gap-8">
                    <Lock className="size-5 text-white" />
                    <p className="text-center text-sm text-white">
                      Cette fonctionnalité n'est pas encore disponible
                    </p>
                  </div>
                </div>
                {error && (
                  <div className="rounded-md bg-red-50 p-3 text-sm text-red-800">
                    {error}
                  </div>
                )}

                <div>
                  <Label htmlFor="name">Nom</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Votre nom"
                    autoComplete="name"
                    {...register('name')}
                    className={errors.name ? 'border-red-500' : ''}
                  />
                  {errors.name && (
                    <p className="text-sm text-red-600">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="username">Nom d'utilisateur</Label>
                  <Input
                    id="username"
                    type="text"
                    placeholder="Votre nom d'utilisateur"
                    autoComplete="username"
                    {...register('username')}
                    className={errors.username ? 'border-red-500' : ''}
                  />
                  {errors.username && (
                    <p className="text-sm text-red-600">
                      {errors.username.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="password">Mot de passe</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      autoComplete="new-password"
                      {...register('password')}
                      className={errors.password ? 'border-red-500' : ''}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute top-1/2 right-3 -translate-y-1/2 text-sm text-gray-500 hover:text-gray-700"
                    >
                      {showPassword ? 'Masquer' : 'Afficher'}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-sm text-red-600">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <Button type="submit" className="w-full" disabled>
                  {isLoading ? 'Inscription...' : "S'inscrire"}
                </Button>
              </form>

              <div className="mt-6 text-center text-sm">
                <span className="text-gray-600">Déjà un compte ? </span>
                <Link
                  to="/connexion"
                  className="text-primary font-medium hover:underline"
                >
                  Se connecter
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

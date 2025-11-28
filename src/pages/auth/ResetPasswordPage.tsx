import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { authService } from '../../services/api/auth.service';
import { resetPasswordSchema, type ResetPasswordFormData } from '../../utils/validators';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../components/ui/card';
import { Layout } from '../../components/layout/Layout';
import { ApiClientError } from '../../services/api/client';

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  useEffect(() => {
    if (!token) {
      setError('Le lien de réinitialisation est invalide. Veuillez vérifier votre email.');
    }
  }, [token]);

  const onSubmit = async (data: ResetPasswordFormData) => {
    if (!token) {
      setError('Le lien de réinitialisation est invalide. Veuillez vérifier votre email.');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      await authService.resetPassword(token, data.new_password);
      setSuccessMessage('Votre mot de passe a été réinitialisé avec succès');
      
      setTimeout(() => {
        navigate('/connexion');
      }, 2500);
    } catch (err) {
      if (err instanceof ApiClientError) {
        if (err.status === 401) {
          setError('Le lien de réinitialisation est invalide ou a expiré (valide 15 minutes)');
        } else if (err.status === 400) {
          setError(err.message || 'Erreur de validation. Veuillez vérifier votre mot de passe.');
        } else {
          setError(err.message || 'Une erreur est survenue. Veuillez réessayer.');
        }
      } else {
        setError('Une erreur est survenue. Veuillez réessayer.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout headerProps={{ hide: true }}>
      <div className="bg-background py-xl lg:px-xl flex min-h-screen items-center justify-center px-8">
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
              <CardTitle className="title-1 lg:mb-8">
                Réinitialisation du mot de passe
              </CardTitle>
              <CardDescription>
                Entrez votre nouveau mot de passe
              </CardDescription>
            </CardHeader>
            <CardContent>
              {successMessage ? (
                <div className="flex flex-col gap-4">
                  <div className="rounded-md bg-green-50 p-3 text-sm text-green-800">
                    {successMessage}
                  </div>
                  <p className="text-center text-sm text-gray-600">
                    Redirection vers la page de connexion...
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="flex flex-col gap-16"
                >
                  {error && (
                    <div className="rounded-md bg-red-50 p-3 text-sm text-red-800">
                      {error}
                    </div>
                  )}

                  {!token && (
                    <div className="rounded-md bg-yellow-50 p-3 text-sm text-yellow-800">
                      Le lien de réinitialisation est invalide. Veuillez vérifier votre email.
                    </div>
                  )}

                  <div>
                    <Label htmlFor="new_password">Nouveau mot de passe</Label>
                    <div className="relative">
                      <Input
                        id="new_password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        autoComplete="new-password"
                        {...register('new_password')}
                        className={errors.new_password ? 'border-red-500' : ''}
                        disabled={!token || isLoading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute top-1/2 right-3 -translate-y-1/2 text-sm text-gray-500 hover:text-gray-700"
                      >
                        {showPassword ? 'Masquer' : 'Afficher'}
                      </button>
                    </div>
                    {errors.new_password && (
                      <p className="text-sm text-red-600">
                        {errors.new_password.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isLoading || !token}
                  >
                    {isLoading ? 'Réinitialisation...' : 'Réinitialiser le mot de passe'}
                  </Button>
                </form>
              )}

              <div className="mt-6 text-center text-sm">
                <span className="text-gray-600">Vous vous souvenez de votre mot de passe ? </span>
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


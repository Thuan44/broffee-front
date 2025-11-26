import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import {
  forgotPasswordSchema,
  type ForgotPasswordFormData,
} from '../../utils/validators';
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

export default function ForgotPasswordPage() {
  const { sendPasswordResetEmail, isLoading, error, clearError } =
    useAuthStore();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    clearError();
    setSuccessMessage(null);
    try {
      await sendPasswordResetEmail(data.email);
      setSuccessMessage(
        'Votre compte a bien été trouvé. Vous recevrez bientôt un e-mail contenant les instructions pour réinitialiser votre mot de passe.'
      );
    } catch (err) {
      // error is handled by the store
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
                Mot de passe oublié
              </CardTitle>
              <CardDescription>
                Entrez votre adresse e-mail et nous vous enverrons un lien pour
                réinitialiser votre mot de passe.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-16"
              >
                {error && (
                  <div className="rounded-md bg-red-50 p-3 text-sm text-red-800">
                    {error}
                  </div>
                )}

                {successMessage && (
                  <div className="rounded-md bg-green-50 p-3 text-sm text-green-800">
                    {successMessage}
                  </div>
                )}

                <div>
                  <Label htmlFor="email">Adresse e-mail</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Votre adresse e-mail"
                    autoComplete="email"
                    {...register('email')}
                    className={errors.email ? 'border-red-500' : ''}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-600">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-4">
                  <Link
                    to="/connexion"
                    className="text-primary text-sm hover:underline"
                  >
                    Retour à la connexion
                  </Link>

                  <Button
                    type="submit"
                    className="ml-auto"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Envoi...' : 'Valider'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Save, ArrowRight } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import {
  coffeeGeneralInfoSchema,
  type CoffeeGeneralInfoFormData,
} from '@/utils/validators';
import { AddCoffeRequest } from '@/types/api/coffee.types';
import { useAuthStore } from '@/stores/authStore';
import { useCoffees } from '@/hooks/useCoffees';
import { useState } from 'react';

const FRIENDS = [
  {
    id: '9c0f0c34-73b7-4b9a-9655-99c6df99e73d',
    username: 'samy',
  },
];

export default function AddCoffeePage() {
  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<CoffeeGeneralInfoFormData>({
    resolver: zodResolver(coffeeGeneralInfoSchema),
  });
  const { addCoffee } = useCoffees();
  const { user } = useAuthStore();
  const [step, setStep] = useState(1);

  const onSubmit = async (data: CoffeeGeneralInfoFormData) => {
    if (!user) return;

    const params: AddCoffeRequest = {
      title: data.title,
      location: data.location,
      date: data.date,
      start_time: data.start_time,
      end_time: data.end_time,
      summary: data.summary,
      user_one_id: data.friend_id,
      user_two_id: user.id,
    };

    await addCoffee(params);
  };

  const onSave = async () => {
    const isValid = await trigger();
    if (isValid) {
      const values = getValues();
      await onSubmit(values);
    }
  };

  const onNext = async () => {
    const isValid = await trigger();
    if (isValid) {
      console.log('Go to next step');
    }
  };

  return (
    <Layout>
      <div className="page-container container">
        <div className="flex flex-col gap-16">
          <div className="mb-16 flex w-full flex-col">
            <h3 className="title-1 mb-8 text-center">Ajouter un café</h3>
            <p className="text-center text-sm text-gray-500">
              Ajoutez un café pour partager votre expérience avec vos amis
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-8"
          >
            <div className="flex items-center justify-center gap-4">
              <div className="flex size-32 items-center justify-center rounded-full bg-gray-200 text-sm font-medium text-gray-600">
                1
              </div>
              <h2 className="text-xl font-semibold">Informations générales</h2>
            </div>

            <div className="mx-auto flex w-full max-w-sm flex-col gap-16">
              <div>
                <Label htmlFor="title">Titre</Label>
                <Input
                  id="title"
                  type="text"
                  placeholder="Donnez un titre à votre café"
                  {...register('title')}
                  className={errors.title ? 'border-red-500' : ''}
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.title.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="friend_id">Ami</Label>
                <Select
                  id="friend_id"
                  {...register('friend_id')}
                  className={errors.friend_id ? 'border-red-500' : ''}
                >
                  <option value="" className="text-gray-500">
                    Sélectionnez un ami
                  </option>
                  {FRIENDS.map((friend) => (
                    <option key={friend.id} value={friend.id}>
                      {friend.username}
                    </option>
                  ))}
                </Select>
                {errors.friend_id && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.friend_id.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="location">Lieu</Label>
                <Input
                  id="location"
                  type="text"
                  placeholder="Où a eu lieu le café ?"
                  {...register('location')}
                  className={errors.location ? 'border-red-500' : ''}
                />
                {errors.location && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.location.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  placeholder="Quand a eu lieu le café ?"
                  {...register('date')}
                  className={errors.date ? 'border-red-500' : ''}
                />
                {errors.date && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.date.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="start_time">Heure début</Label>
                  <Input
                    id="start_time"
                    type="time"
                    placeholder="À quelle heure a eu lieu le café ?"
                    {...register('start_time')}
                    className={errors.start_time ? 'border-red-500' : ''}
                  />
                  {errors.start_time && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.start_time.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="end_time">Heure fin</Label>
                  <Input
                    id="end_time"
                    type="time"
                    placeholder="À quelle heure a terminé le café ?"
                    {...register('end_time')}
                    className={errors.end_time ? 'border-red-500' : ''}
                  />
                  {errors.end_time && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.end_time.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="summary">Résumé</Label>
                <Textarea
                  id="summary"
                  placeholder="Résumez votre expérience en quelques mots"
                  rows={4}
                  {...register('summary')}
                  className={errors.summary ? 'border-red-500' : ''}
                />
                {errors.summary && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.summary.message}
                  </p>
                )}
              </div>

              <div className="flex gap-4 self-end">
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  onClick={onSave}
                  className="flex w-[130px] items-center justify-center gap-8 p-8 text-sm"
                >
                  <Save className="size-5" /> Enregistrer
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  onClick={onNext}
                  className="flex w-[130px] items-center justify-center gap-8 p-8 text-sm"
                >
                  Détailler
                  <ArrowRight className="size-5" />
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

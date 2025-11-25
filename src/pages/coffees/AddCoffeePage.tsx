import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Save,
  ArrowRight,
  Check,
  Plus,
  Image as ImageIcon,
  Star,
  ArrowLeft,
  Coffee,
  Home,
  Trash,
} from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import {
  coffeeGeneralInfoSchema,
  type CoffeeGeneralInfoFormData,
} from '@/utils/validators';
import {
  AddCoffeRequest,
  Theme,
  UpdateCoffeRequest,
  Coffee as CoffeeType,
} from '@/types/api/coffee.types';
import { User } from '@/types/api/user.types';
import { useAuthStore } from '@/stores/authStore';
import { useCoffees } from '@/hooks/useCoffees';
import { useUploadImage } from '@/hooks/useUploadImage';
import { useState, useEffect } from 'react';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import Dialog from '@/components/ui/dialog';

export default function AddCoffeePage() {
  const { id } = useParams<{ id: string }>();
  const isEditMode = !!id;
  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    reset,
    formState: { errors },
  } = useForm<CoffeeGeneralInfoFormData>({
    resolver: zodResolver(coffeeGeneralInfoSchema),
  });
  const {
    themes,
    friends,
    addCoffee,
    updateCoffee,
    getCoffeeById,
    deleteCoffee,
    createTheme,
    isLoading,
    error,
  } = useCoffees();
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [completeNote, setCompleteNote] = useState('');
  const [selectedThemes, setSelectedThemes] = useState<number[]>([]);
  const [rating, setRating] = useState(0);
  const [coffee, setCoffee] = useState<CoffeeType | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [coffeeToDeleteId, setCoffeeToDeleteId] = useState<string | null>(null);
  const [isDeletingCoffee, setIsDeletingCoffee] = useState(false);
  const [isAddThemeOpen, setIsAddThemeOpen] = useState(false);
  const [themeName, setThemeName] = useState('');
  const [themeSlug, setThemeSlug] = useState('');
  const [themeError, setThemeError] = useState<string | null>(null);
  const [isCreatingTheme, setIsCreatingTheme] = useState(false);
  const { selectedImage, imageError, imagePreview, handleImageChange } =
    useUploadImage();

  useEffect(() => {
    if (isEditMode && id && user) {
      const fetchCoffee = async () => {
        const fetchedCoffee = await getCoffeeById(id);
        if (fetchedCoffee) {
          setCoffee(fetchedCoffee);

          reset({
            title: fetchedCoffee.title,
            location: fetchedCoffee.location,
            date: fetchedCoffee.date,
            start_time: fetchedCoffee.start_time,
            end_time: fetchedCoffee.end_time,
            summary: fetchedCoffee.summary || '',
            friend_id:
              fetchedCoffee.user_one_id === user.id
                ? fetchedCoffee.user_two_id
                : fetchedCoffee.user_one_id,
          });

          setCompleteNote(fetchedCoffee.complete_note || '');
          setRating(fetchedCoffee.rating || 0);
          setSelectedThemes(
            fetchedCoffee.themes?.map((theme) => Number(theme.id)) || []
          );
        }
      };
      fetchCoffee();
    }
  }, [isEditMode, id, user, getCoffeeById, reset]);

  const submitCoffee = async (includeStep2Data: boolean) => {
    if (!user) return;

    const values = getValues();

    if (isEditMode && id) {
      const formData = new FormData();
      formData.append('title', values.title);
      formData.append('location', values.location);
      formData.append('date', values.date);
      formData.append('start_time', values.start_time);
      formData.append('end_time', values.end_time);
      formData.append('summary', values.summary);
      formData.append('user_one_id', values.friend_id);
      formData.append('user_two_id', user.id);

      if (includeStep2Data) {
        if (completeNote) {
          formData.append('complete_note', completeNote);
        }

        if (rating > 0) {
          formData.append('rating', rating.toString());
        }

        if (selectedThemes.length > 0) {
          selectedThemes.forEach((themeId) =>
            formData.append('theme_ids[]', themeId.toString())
          );
        }

        if (selectedImage) {
          formData.append('image', selectedImage);
        }

        const updatedCoffee = await updateCoffee(id, formData);
        return updatedCoffee;
      }

      const updatedCoffee = await updateCoffee(id, params);
      return updatedCoffee;
    } else {
      const formData = new FormData();
      formData.append('title', values.title);
      formData.append('location', values.location);
      formData.append('date', values.date);
      formData.append('start_time', values.start_time);
      formData.append('end_time', values.end_time);
      formData.append('summary', values.summary);
      formData.append('user_one_id', values.friend_id);
      formData.append('user_two_id', user.id);

      if (includeStep2Data) {
        if (completeNote) {
          formData.append('complete_note', completeNote);
        }
        if (rating > 0) {
          formData.append('rating', rating.toString());
        }
        if (selectedThemes.length > 0) {
          selectedThemes.forEach((themeId) =>
            formData.append('theme_ids[]', themeId.toString())
          );
        }
        if (selectedImage) {
          formData.append('image', selectedImage);
        }
      }

      const newCoffee = await addCoffee(formData);
      return newCoffee;
    }
  };

  const onSubmit = async () => {
    const isValid = await trigger();
    if (isValid) {
      const coffee = await submitCoffee(step === 1 ? false : true);
      if (coffee) {
        setStep(3);
      }
    }
  };

  const onNext = async () => {
    const isValid = await trigger();
    if (isValid) {
      setStep(step + 1);
    }
  };

  const handleThemeToggle = (id: number) => {
    setSelectedThemes((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const handleStarClick = (index: number) => {
    setRating(index + 1);
  };

  const handleDeleteCoffee = () => {
    if (!id) return;
    setCoffeeToDeleteId(id);
    setIsDeleteDialogOpen(true);
  };

  const closeDeleteDialog = () => {
    setIsDeleteDialogOpen(false);
    setCoffeeToDeleteId(null);
  };

  const confirmDeleteCoffee = async () => {
    if (!coffeeToDeleteId) return;
    setIsDeletingCoffee(true);
    try {
      await deleteCoffee(coffeeToDeleteId);
      navigate('/cafes');
    } finally {
      setIsDeletingCoffee(false);
      closeDeleteDialog();
    }
  };

  if (isEditMode && isLoading && !coffee) {
    return (
      <Layout>
        <div className="page-container container">
          <div className="mt-60 flex items-center justify-center">
            <div className="border-primary inline-block h-32 w-32 animate-spin rounded-full border-4 border-solid border-r-transparent"></div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="page-container container">
        <div className="flex flex-col gap-16">
          <div className="mb-16 flex w-full flex-col">
            <h3 className="title-1 mb-8 text-center">
              {step === 3
                ? 'Bravo!'
                : isEditMode
                  ? 'Modifier un café'
                  : 'Ajouter un café'}
            </h3>
            {step === 3 && (
              <p className="text-center text-sm text-gray-500">
                {isEditMode
                  ? 'Votre café a bien été modifié.'
                  : 'Votre café a bien été créé.'}
              </p>
            )}
            <p className="text-center text-sm text-gray-500">
              {step === 3
                ? 'En voilà une amitié durable et inspirante !'
                : isEditMode
                  ? 'Modifiez les informations de votre café'
                  : 'Ajoutez un café pour partager votre expérience avec vos amis'}
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-8"
          >
            {step === 1 && (
              <>
                <div className="flex items-center justify-center gap-4">
                  <div className="flex size-32 items-center justify-center rounded-full bg-gray-200 text-sm font-medium text-gray-600">
                    1
                  </div>
                  <h2 className="text-xl font-semibold">
                    Informations générales
                  </h2>
                </div>

                {error && (
                  <p className="text-center text-sm text-red-600">{error}</p>
                )}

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
                      {friends?.map((friend: User) => (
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
                    {isEditMode && (
                      <Button
                        variant="ghost"
                        className="h-[44px] px-8 text-red-700"
                        onClick={handleDeleteCoffee}
                      >
                        <Trash className="size-5" />
                      </Button>
                    )}
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="flex w-[130px] items-center justify-center gap-8 p-8 text-sm"
                    >
                      <Save className="size-5" />{' '}
                      {isEditMode ? 'Modifier' : 'Enregistrer'}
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
              </>
            )}

            {step === 2 && (
              <>
                <div className="flex items-center justify-center gap-4">
                  <div className="flex size-32 items-center justify-center rounded-full bg-gray-200 text-sm font-medium text-gray-600">
                    2
                  </div>
                  <h2 className="text-xl font-semibold">
                    Informations détaillées
                  </h2>
                </div>

                {error && (
                  <p className="text-center text-sm text-red-600">{error}</p>
                )}

                <div className="mx-auto flex w-full max-w-sm flex-col gap-16">
                  <div>
                    <Label htmlFor="complete_note">Note complète</Label>
                    <Textarea
                      id="complete_note"
                      placeholder="Rédigez votre note complète"
                      rows={6}
                      value={completeNote}
                      onChange={(e) => setCompleteNote(e.target.value)}
                      className="min-h-[120px]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <Label>Sujets abordés</Label>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="flex items-center justify-center p-0"
                        onClick={() => setIsAddThemeOpen(true)}
                        disabled={user?.roles !== 'ADMIN'}
                      >
                        <Plus className="size-5" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-16">
                      {themes.map((theme: Theme) => (
                        <Checkbox
                          key={theme.id}
                          label={theme.name}
                          checked={selectedThemes.includes(Number(theme.id))}
                          onChange={() => handleThemeToggle(Number(theme.id))}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="image">Image souvenir</Label>
                    <div className="relative">
                      <Input
                        id="image"
                        type="file"
                        accept="image/png,image/webp,image/avif,image/jpeg,image/jpg"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                      <label
                        htmlFor="image"
                        className="flex h-10 w-full cursor-pointer items-center justify-start gap-8 rounded-md border border-gray-300 bg-white px-3 py-2 text-base hover:bg-gray-50"
                      >
                        <ImageIcon className="size-5 text-gray-400" />
                        <span className="text-sm text-gray-500">
                          {selectedImage
                            ? selectedImage.name
                            : 'Ajouter une image souvenir'}
                        </span>
                      </label>
                    </div>
                    {imageError && (
                      <p className="mt-1 text-sm text-red-600">{imageError}</p>
                    )}
                    {imagePreview && (
                      <div className="mt-4">
                        <img
                          src={imagePreview}
                          alt="Aperçu"
                          className="h-32 w-32 rounded-md object-cover"
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    <Label className="mb-8 block">Note</Label>
                    <div className="flex gap-4">
                      {Array.from({ length: 5 }, (_, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => handleStarClick(index)}
                          className="cursor-pointer focus:outline-none"
                        >
                          <Star
                            className={`size-6 transition-colors ${
                              index < rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'fill-gray-300 text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 self-end">
                    <Button
                      type="button"
                      variant="primary"
                      size="lg"
                      onClick={() => setStep(step - 1)}
                      className="min-w-[130px] items-center justify-center gap-8 p-8 text-sm"
                    >
                      <ArrowLeft className="size-5" /> Retour
                    </Button>
                    <Button
                      type="submit"
                      variant="secondary"
                      size="lg"
                      className="min-w-[130px] items-center justify-center gap-8 p-8 text-sm"
                    >
                      <Check className="size-5" />{' '}
                      {isEditMode ? 'Modifier' : 'Créer le café'}
                    </Button>
                  </div>
                </div>
                <Dialog
                  open={isAddThemeOpen}
                  title="Ajouter un thème"
                  onClose={() => {
                    setIsAddThemeOpen(false);
                    setThemeName('');
                    setThemeSlug('');
                    setThemeError(null);
                  }}
                  footer={
                    <div className="flex gap-4">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setIsAddThemeOpen(false);
                          setThemeName('');
                          setThemeSlug('');
                          setThemeError(null);
                        }}
                      >
                        Annuler
                      </Button>
                      <Button
                        variant="primary"
                        onClick={async () => {
                          setThemeError(null);
                          if (!themeName.trim()) {
                            setThemeError('Le nom du thème est requis.');
                            return;
                          }

                          if (!/^[a-z]+$/.test(themeSlug)) {
                            setThemeError(
                              'Le slug doit contenir uniquement des lettres minuscules (a-z) sans espaces.'
                            );
                            return;
                          }

                          setIsCreatingTheme(true);
                          try {
                            const newTheme = await createTheme({
                              name: themeName.trim(),
                              slug: themeSlug.trim(),
                            });
                            if (newTheme) {
                              // add the newly created theme to selectedThemes
                              setSelectedThemes((prev) => [
                                ...prev,
                                Number(newTheme.id),
                              ]);
                              setIsAddThemeOpen(false);
                              setThemeName('');
                              setThemeSlug('');
                              setThemeError(null);
                            }
                          } catch (err) {
                            setThemeError(
                              err instanceof Error
                                ? err.message
                                : 'Erreur lors de la création du thème'
                            );
                          } finally {
                            setIsCreatingTheme(false);
                          }
                        }}
                        disabled={isCreatingTheme}
                      >
                        {isCreatingTheme ? 'Création...' : 'Créer'}
                      </Button>
                    </div>
                  }
                >
                  <div className="flex flex-col gap-4">
                    <div>
                      <Label htmlFor="theme_name">Nom du thème</Label>
                      <Input
                        id="theme_name"
                        value={themeName}
                        onChange={(e) => setThemeName(e.target.value)}
                        placeholder="Ex: Voyage"
                      />
                    </div>

                    <div>
                      <Label htmlFor="theme_slug">Slug</Label>
                      <Input
                        id="theme_slug"
                        value={themeSlug}
                        onChange={(e) => setThemeSlug(e.target.value)}
                        placeholder="Ex: voyage"
                      />
                      <p className="mt-1 text-sm text-gray-400">
                        Le slug ne doit contenir que des lettres minuscules
                        (a-z), sans espaces ni caractères spéciaux.
                      </p>
                      {themeError && (
                        <p className="mt-1 text-sm text-red-600">
                          {themeError}
                        </p>
                      )}
                    </div>
                  </div>
                </Dialog>
              </>
            )}

            {step === 3 && (
              <div className="mx-auto flex flex-col items-center gap-16">
                <div className="flex w-full gap-4">
                  <Button
                    type="button"
                    variant="primary"
                    size="lg"
                    onClick={() => navigate('/')}
                    className="min-w-[130px] items-center justify-center gap-8 p-8 text-sm"
                  >
                    <Home className="size-5" />
                    Aller à l'accueil
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    size="lg"
                    onClick={() => navigate('/cafes')}
                    className="min-w-[130px] items-center justify-center gap-8 p-8 text-sm"
                  >
                    <Coffee className="size-5" />
                    Voir les cafés
                  </Button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
      <ConfirmDialog
        open={isDeleteDialogOpen}
        title="Supprimer ce café ?"
        description="Cette action est définitive. Confirme la suppression de ce café et de toutes ses informations associées."
        confirmLabel="Supprimer"
        cancelLabel="Annuler"
        onCancel={closeDeleteDialog}
        onConfirm={confirmDeleteCoffee}
        isLoading={isDeletingCoffee}
        confirmButtonClassName="bg-red-700 hover:bg-red-800"
      />
    </Layout>
  );
}

import { z } from 'zod';

export const loginSchema = z.object({
  username: z
    .string()
    .min(3, "Le nom d'utilisateur doit contenir au moins 3 caractères"),
  password: z
    .string()
    .min(8, 'Le mot de passe doit contenir au moins 8 caractères'),
});

export const registerSchema = z.object({
  username: z
    .string()
    .min(3, "Le nom d'utilisateur doit contenir au moins 3 caractères"),
  password: z
    .string()
    .min(8, 'Le mot de passe doit contenir au moins 8 caractères'),
  email: z
    .email("L'adresse e-mail est invalide")
    .min(1, "L'adresse e-mail est requise"),
});

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .email("L'adresse e-mail est invalide")
    .min(1, "L'adresse e-mail est requise"),
});

export const resetPasswordSchema = z.object({
  new_password: z
    .string()
    .min(8, 'Le mot de passe doit contenir au moins 8 caractères'),
});

export const coffeeGeneralInfoSchema = z
  .object({
    title: z.string().min(1, 'Le titre est requis'),
    location: z.string().min(1, 'Le lieu est requis'),
    date: z.string().min(1, 'La date est requise'),
    start_time: z.string().min(1, "L'heure de début est requise"),
    end_time: z.string().min(1, "L'heure de fin est requise"),
    summary: z
      .string()
      .min(1, 'Le résumé est requis')
      .max(200, 'Le résumé doit contenir au plus 200 caractères'),
    friend_id: z.string().min(1, "L'ami est requis"),
  })
  .refine((d) => d.end_time > d.start_time, {
    message: "L'heure de fin doit être supérieure à l'heure de début",
    path: ['end_time'],
  });

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
export type CoffeeGeneralInfoFormData = z.infer<typeof coffeeGeneralInfoSchema>;

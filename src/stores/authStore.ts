import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { authService } from '@/services/api/auth.service';
import { userService } from '@/services/api/user.service';
import type { User, UserStats } from '@/types/api/user.types';
import type { RegisterDto } from '@/types/api/auth.types';
import { useCoffeeStore } from './coffeesStore';

interface AuthState {
  user: User | null;
  stats: UserStats | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  sendPasswordResetEmail: (email: string) => Promise<void>;
  login: (username: string, password: string) => Promise<void>;
  register: (data: RegisterDto) => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
  updateUser: (user: Partial<User>) => void;
  getUserStats: () => Promise<UserStats | null>;
  clearError: () => void;
}

// Load initial state from localStorage
const loadInitialState = () => {
  const storedToken = localStorage.getItem('auth_token');
  const storedUser = localStorage.getItem('auth_user');

  if (storedToken && storedUser) {
    try {
      return {
        token: storedToken,
        user: JSON.parse(storedUser) as User,
        isAuthenticated: true,
      };
    } catch {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
    }
  }

  return {
    token: null,
    user: null,
    stats: null,
    isAuthenticated: false,
  };
};

const initialState = loadInitialState();

export const useAuthStore = create<AuthState>()(
  devtools(
    (set, get) => ({
      ...initialState,
      isLoading: false,
      error: null,

      login: async (username: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.login({ username, password });
          localStorage.setItem('auth_token', response.access_token);
          localStorage.setItem('auth_user', JSON.stringify(response.user));
          set({
            user: response.user,
            token: response.access_token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          const message =
            error instanceof Error ? error.message : 'Erreur de connexion';
          set({
            isLoading: false,
            error: message,
            isAuthenticated: false,
          });
          throw error;
        }
      },

      register: async (data: RegisterDto) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.register(data);
          localStorage.setItem('auth_token', response.access_token);
          localStorage.setItem('auth_user', JSON.stringify(response.user));
          set({
            user: response.user,
            token: response.access_token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          const message =
            error instanceof Error
              ? error.message
              : "Erreur lors de l'inscription";
          set({
            isLoading: false,
            error: message,
            isAuthenticated: false,
          });
          throw error;
        }
      },

      logout: () => {
        authService.logout().catch(() => {
          // Ignore errors
        });
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
        useCoffeeStore.getState().resetState();
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          error: null,
        });
      },

      refreshToken: async () => {
        const { token } = get();
        if (!token) return;

        try {
          const response = await authService.refreshToken(token);
          localStorage.setItem('auth_token', response.access_token);
          localStorage.setItem('auth_user', JSON.stringify(response.user));
          set({
            user: response.user,
            token: response.access_token,
            isAuthenticated: true,
          });
        } catch (error) {
          get().logout();
        }
      },

      updateUser: (userData: Partial<User>) => {
        const { user } = get();
        if (user) {
          const updatedUser = { ...user, ...userData };
          localStorage.setItem('auth_user', JSON.stringify(updatedUser));
          set({ user: updatedUser });
        }
      },

      getUserStats: async () => {
        const { user } = get();
        if (!user) return;
        const response = await userService.getUserStats(user.id);
        set({ stats: response });
      },

      sendPasswordResetEmail: async (email: string) => {
        set({ isLoading: true, error: null });
        try {
          await authService.sendPasswordResetEmail(email);
          set({ isLoading: false });
        } catch (error) {
          const message =
            error instanceof Error
              ? error.message
              : "Erreur lors de l'envoi de l'email de réinitialisation";
          set({ isLoading: false, error: message });
          throw error;
        }
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    { name: 'AuthStore' }
  )
);

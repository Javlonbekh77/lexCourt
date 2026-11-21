import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../../types';
import { authService, LoginDTO, RegisterDTO } from './authService';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (dto: LoginDTO) => Promise<User>;
  register: (dto: RegisterDTO) => Promise<User>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: authService.getCurrentUser(),
      isAuthenticated: !!authService.getCurrentUser(),
      isLoading: false,
      error: null,

      login: async (dto: LoginDTO) => {
        set({ isLoading: true, error: null });
        try {
          const user = await authService.login(dto);
          set({ user, isAuthenticated: true, isLoading: false, error: null });
          return user;
        } catch (err: any) {
          const message = err?.message || "Tizimga kirishda xatolik yuz berdi";
          set({ error: message, isLoading: false });
          throw new Error(message);
        }
      },

      register: async (dto: RegisterDTO) => {
        set({ isLoading: true, error: null });
        try {
          const user = await authService.register(dto);
          set({ user, isAuthenticated: true, isLoading: false, error: null });
          return user;
        } catch (err: any) {
          const message = err?.message || "Ro‘yxatdan o‘tishda xatolik yuz berdi";
          set({ error: message, isLoading: false });
          throw new Error(message);
        }
      },

      logout: () => {
        authService.logout();
        set({ user: null, isAuthenticated: false, error: null });
      },

      clearError: () => set({ error: null })
    }),
    {
      name: 'sui-generis-auth-store',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated })
    }
  )
);

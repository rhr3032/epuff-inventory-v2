import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';
import { mockUsers, DEMO_CREDENTIALS } from '@/lib/mock/users';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          // Simulate API call with delay
          await new Promise((resolve) => setTimeout(resolve, 500));

          // Check against demo credentials
          const isValidCredential = Object.values(DEMO_CREDENTIALS).some(
            (cred) => cred.email === email && cred.password === password
          );

          if (!isValidCredential) {
            throw new Error('Invalid email or password');
          }

          // Find user by email
          const user = mockUsers.find((u) => u.email === email);
          if (!user) {
            throw new Error('User not found');
          }

          // Simulate JWT token storage
          localStorage.setItem('auth_token', `mock-jwt-token-${user.id}`);

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      logout: () => {
        localStorage.removeItem('auth_token');
        set({
          user: null,
          isAuthenticated: false,
        });
      },

      setUser: (user: User | null) => {
        set({
          user,
          isAuthenticated: user !== null,
        });
      },
    }),
    {
      name: 'auth-store',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

// Initialize auth from token on app load
export function initializeAuth() {
  const token = localStorage.getItem('auth_token');
  if (token) {
    // In a real app, verify token with backend
    const userId = token.replace('mock-jwt-token-', '');
    const user = mockUsers.find((u) => u.id === userId);
    if (user) {
      useAuthStore.setState({
        user,
        isAuthenticated: true,
      });
    }
  }
}

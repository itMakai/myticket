import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import * as authApi from '../api/auth';

const normalizeUser = (user) => user ? { ...user, role: user.role?.toLowerCase() } : user;

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (data) => {
        set({ isLoading: true });
        try {
          const response = await authApi.login(data);
          const { user, token, accessToken } = response.data;
          set({ user: normalizeUser(user), token: token || accessToken, isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      register: async (data) => {
        set({ isLoading: true });
        try {
          const response = await authApi.register(data);
          const { user, token, accessToken } = response.data;
          set({ user: normalizeUser(user), token: token || accessToken, isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      logout: () => set({ user: null, token: null, isAuthenticated: false }),

      refreshToken: async () => {
        try {
          const response = await authApi.refreshToken();
          const { token, accessToken } = response.data;
          const nextToken = token || accessToken;
          if (!nextToken) throw new Error('Refresh response did not include an access token');
          set({ token: nextToken, isAuthenticated: true });
        } catch (error) {
          set({ user: null, token: null, isAuthenticated: false });
          throw error;
        }
      },

      loadUser: async () => {
        try {
          const response = await authApi.getMe();
          set({ user: normalizeUser(response.data), isAuthenticated: true });
        } catch (error) {
          console.error('Failed to load user', error);
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.token) {
          state.isAuthenticated = true;
          state.loadUser();
        }
      },
    }
  )
);

export default useAuthStore;

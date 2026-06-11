import { create } from 'zustand';
import { setAccessToken } from '../lib/api';

export interface AuthUser {
  id: string;
  username: string;
  displayName: string;
  profilePhoto?: string;
  email?: string;
}

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  setAuth: (user: AuthUser, token: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  setAuth: (user, accessToken) => {
    setAccessToken(accessToken);
    set({ user, accessToken });
  },
  clearAuth: () => {
    setAccessToken(null);
    set({ user: null, accessToken: null });
  },
}));

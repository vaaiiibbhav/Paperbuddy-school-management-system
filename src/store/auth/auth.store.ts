import { create } from "zustand";
import { AuthStore } from "./auth.types";

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
};

export const useAuthStore = create<AuthStore>((set) => ({
  ...initialState,

  login: (user, token) =>
    set({
      user,
      token,
      isAuthenticated: true,
    }),

  logout: () =>
    set({
      ...initialState,
    }),

  setLoading: (loading) =>
    set({
      isLoading: loading,
    }),
}));
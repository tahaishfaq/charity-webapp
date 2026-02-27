import { create } from "zustand";

export const useUserStore = create((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  mergeUser: (partial) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...partial } : { ...partial },
    })),
  clearUser: () => set({ user: null }),
}));


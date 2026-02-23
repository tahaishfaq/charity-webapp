import { create } from "zustand";

export const useAuthStore = create((set) => ({
  sessionExpired: false,
  setSessionExpired: (expired) => set({ sessionExpired: expired }),
  clearSessionExpired: () => set({ sessionExpired: false }),
}));

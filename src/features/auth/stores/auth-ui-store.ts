import { create } from "zustand";

type AuthUiStore = {
  loginPasswordVisible: boolean;
  signupPasswordVisible: boolean;
  /** Onboarding: the avatar input isn't registered with the form. */
  hasAvatar: boolean;
  toggleLoginPasswordVisible: () => void;
  toggleSignupPasswordVisible: () => void;
  setHasAvatar: (hasAvatar: boolean) => void;
  reset: () => void;
};

const initial = {
  loginPasswordVisible: false,
  signupPasswordVisible: false,
  hasAvatar: false,
};

export const useAuthUiStore = create<AuthUiStore>()((set) => ({
  ...initial,
  toggleLoginPasswordVisible: () =>
    set((s) => ({ loginPasswordVisible: !s.loginPasswordVisible })),
  toggleSignupPasswordVisible: () =>
    set((s) => ({ signupPasswordVisible: !s.signupPasswordVisible })),
  setHasAvatar: (hasAvatar) => set({ hasAvatar }),
  reset: () => set(initial),
}));

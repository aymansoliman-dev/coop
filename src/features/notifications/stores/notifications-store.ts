import { create } from "zustand";

type NotificationsStore = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

export const useNotificationsStore = create<NotificationsStore>()((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
}));

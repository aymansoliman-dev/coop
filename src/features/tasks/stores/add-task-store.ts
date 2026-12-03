import { create } from "zustand";

type AddTaskStore = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

export const useAddTaskStore = create<AddTaskStore>()((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
}));

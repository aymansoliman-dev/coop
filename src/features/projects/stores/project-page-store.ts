import { create } from "zustand";

type ProjectPageStore = {
  tab: string;
  setTab: (tab: string) => void;
  reset: () => void;
};

export const useProjectPageStore = create<ProjectPageStore>()((set) => ({
  tab: "overview",
  setTab: (tab) => set({ tab }),
  reset: () => set({ tab: "overview" }),
}));

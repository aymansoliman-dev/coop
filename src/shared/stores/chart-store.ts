import { create } from "zustand";

type ChartStore = {
  timeRange: string;
  setTimeRange: (timeRange: string) => void;
};

export const useChartStore = create<ChartStore>()((set) => ({
  timeRange: "90d",
  setTimeRange: (timeRange) => set({ timeRange }),
}));

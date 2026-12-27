import { create } from "zustand";
import type {
  SortBy,
  SortDirection,
  Task,
} from "@/features/tasks/components/tasks-table";
import type { ColumnId } from "@/features/tasks/components/tasks-table-config";

type TasksTableState = {
  /** Manually arranged task ids (drag and drop). */
  order: string[];
  sortBy: SortBy;
  sortDirection: SortDirection;
  selectedIds: Set<string>;
  columnVisibility: Partial<Record<ColumnId, boolean>>;
  /** Which project's saved preferences are currently loaded in the store. */
  loadedPreferencesKey: string | null;
  /** Stays set while the drawer animates closed. */
  viewedTask: Task | null;
  drawerOpen: boolean;
};

type TasksTableActions = {
  setOrder: (order: string[]) => void;
  setSortBy: (sortBy: SortBy) => void;
  setSortDirection: (direction: SortDirection) => void;
  toggleSortDirection: () => void;
  setRowSelected: (id: string, checked: boolean) => void;
  setSelectedIds: (ids: Iterable<string>) => void;
  clearSelection: () => void;
  setColumnVisible: (id: ColumnId, visible: boolean) => void;
  loadPreferences: (
    key: string,
    preferences: Pick<
      TasksTableState,
      "columnVisibility" | "sortBy" | "sortDirection"
    >,
  ) => void;
  resetPreferencesKey: () => void;
  viewTask: (task: Task) => void;
  setDrawerOpen: (open: boolean) => void;
  /** Back to a clean slate (the store outlives the component). */
  reset: () => void;
};

export type TasksTableStore = TasksTableState & TasksTableActions;

const initialState = (): TasksTableState => ({
  order: [],
  sortBy: "manual",
  sortDirection: "asc",
  selectedIds: new Set<string>(),
  columnVisibility: {},
  loadedPreferencesKey: null,
  viewedTask: null,
  drawerOpen: false,
});

export const useTasksTableStore = create<TasksTableStore>()((set) => ({
  ...initialState(),
  reset: () => set(initialState()),

  setOrder: (order) => set({ order }),
  setSortBy: (sortBy) =>
    set({
      sortBy,
      // Most urgent first when sorting by priority
      ...(sortBy === "priority" ? { sortDirection: "desc" as const } : {}),
    }),
  setSortDirection: (sortDirection) => set({ sortDirection }),
  toggleSortDirection: () =>
    set((s) => ({ sortDirection: s.sortDirection === "asc" ? "desc" : "asc" })),

  setRowSelected: (id, checked) =>
    set((s) => {
      const next = new Set(s.selectedIds);
      if (checked) next.add(id);
      else next.delete(id);
      return { selectedIds: next };
    }),
  setSelectedIds: (ids) => set({ selectedIds: new Set(ids) }),
  clearSelection: () => set({ selectedIds: new Set() }),

  setColumnVisible: (id, visible) =>
    set((s) => ({
      columnVisibility: { ...s.columnVisibility, [id]: visible },
    })),
  loadPreferences: (key, { columnVisibility, sortBy, sortDirection }) =>
    set({
      columnVisibility,
      sortBy,
      sortDirection,
      loadedPreferencesKey: key,
    }),
  resetPreferencesKey: () => set({ loadedPreferencesKey: null }),

  viewTask: (viewedTask) => set({ viewedTask, drawerOpen: true }),
  setDrawerOpen: (drawerOpen) => set({ drawerOpen }),
}));

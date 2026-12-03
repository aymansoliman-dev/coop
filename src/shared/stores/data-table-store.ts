import { create } from "zustand";
import type {
  ColumnFiltersState,
  RowSelectionState,
  ColumnVisibilityState,
  SortingState,
} from "@tanstack/react-table";

// TanStack Table passes either a value or an updater function.
type Updater<T> = T | ((old: T) => T);
const apply = <T>(updater: Updater<T>, old: T): T =>
  typeof updater === "function" ? (updater as (old: T) => T)(old) : updater;

type Pagination = { pageIndex: number; pageSize: number };

type DataTableState = {
  /** `null` until rows are reordered; the table falls back to its props. */
  rows: unknown[] | null;
  rowSelection: RowSelectionState;
  columnVisibility: ColumnVisibilityState;
  columnFilters: ColumnFiltersState;
  sorting: SortingState;
  pagination: Pagination;
};

type DataTableActions = {
  setRows: (updater: (rows: unknown[] | null) => unknown[]) => void;
  setRowSelection: (u: Updater<RowSelectionState>) => void;
  setColumnVisibility: (u: Updater<ColumnVisibilityState>) => void;
  setColumnFilters: (u: Updater<ColumnFiltersState>) => void;
  setSorting: (u: Updater<SortingState>) => void;
  setPagination: (u: Updater<Pagination>) => void;
  reset: () => void;
};

const initial: DataTableState = {
  rows: null,
  rowSelection: {},
  columnVisibility: {},
  columnFilters: [],
  sorting: [],
  pagination: { pageIndex: 0, pageSize: 10 },
};

export const useDataTableStore = create<DataTableState & DataTableActions>()(
  (set) => ({
    ...initial,
    setRows: (updater) => set((s) => ({ rows: updater(s.rows) })),
    setRowSelection: (u) => set((s) => ({ rowSelection: apply(u, s.rowSelection) })),
    setColumnVisibility: (u) =>
      set((s) => ({ columnVisibility: apply(u, s.columnVisibility) })),
    setColumnFilters: (u) =>
      set((s) => ({ columnFilters: apply(u, s.columnFilters) })),
    setSorting: (u) => set((s) => ({ sorting: apply(u, s.sorting) })),
    setPagination: (u) => set((s) => ({ pagination: apply(u, s.pagination) })),
    reset: () => set(initial),
  }),
);

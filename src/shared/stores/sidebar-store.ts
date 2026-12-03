import { create } from "zustand";

export const SIDEBAR_COOKIE_NAME = "sidebar_state";
export const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

type SidebarState = {
  /** Desktop sidebar: expanded (true) or collapsed (false). */
  open: boolean;
  /** Mobile sidebar sheet. */
  openMobile: boolean;
};

type SidebarActions = {
  setOpen: (open: boolean) => void;
  setOpenMobile: (open: boolean) => void;
  toggleOpen: () => void;
  toggleOpenMobile: () => void;
};

export type SidebarStore = SidebarState & SidebarActions;

function persistOpen(open: boolean) {
  if (typeof document === "undefined") return;
  document.cookie = `${SIDEBAR_COOKIE_NAME}=${open}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
}

export const useSidebarStore = create<SidebarStore>()((set, get) => ({
  open: true,
  openMobile: false,

  setOpen: (open) => {
    persistOpen(open);
    set({ open });
  },
  setOpenMobile: (openMobile) => set({ openMobile }),
  toggleOpen: () => get().setOpen(!get().open),
  toggleOpenMobile: () => set((s) => ({ openMobile: !s.openMobile })),
}));

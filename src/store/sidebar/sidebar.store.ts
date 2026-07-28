import { create } from "zustand";
import { SidebarStore } from "./sidebar.types";

export const useSidebarStore =
  create<SidebarStore>((set) => ({
    collapsed: false,

    toggle: () =>
      set((state) => ({
        collapsed: !state.collapsed,
      })),

    collapse: () =>
      set({
        collapsed: true,
      }),

    expand: () =>
      set({
        collapsed: false,
      }),
  }));
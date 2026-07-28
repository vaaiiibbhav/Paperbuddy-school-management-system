import { create } from "zustand";
import { ThemeStore } from "./theme.types";

export const useThemeStore =
  create<ThemeStore>((set) => ({
    mode: "dark",

    setTheme: (mode) =>
      set({
        mode,
      }),
  }));
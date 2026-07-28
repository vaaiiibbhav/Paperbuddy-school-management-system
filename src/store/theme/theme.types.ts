export type ThemeMode =
  | "light"
  | "dark"
  | "system";

export interface ThemeState {
  mode: ThemeMode;
}

export interface ThemeActions {
  setTheme: (theme: ThemeMode) => void;
}

export type ThemeStore =
  ThemeState &
  ThemeActions;
export interface SidebarState {
  collapsed: boolean;
}

export interface SidebarActions {
  toggle: () => void;
  collapse: () => void;
  expand: () => void;
}

export type SidebarStore =
  SidebarState &
  SidebarActions;
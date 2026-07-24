import { create } from 'zustand'

interface UIState {
  sidebarCollapsed: boolean
  aiPanelOpen: boolean
  toggleSidebar: () => void
  setAiPanelOpen: (open: boolean) => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  aiPanelOpen: false,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setAiPanelOpen: (open) => set({ aiPanelOpen: open }),
}))

import { create } from "zustand";

import type { ConfigurationRecord } from "./types";

interface ConfigurationUiState {
  createOpen: boolean;
  editRecord: ConfigurationRecord | null;
  viewRecord: ConfigurationRecord | null;
  deleteRecord: ConfigurationRecord | null;
  selectedIds: string[];
  setCreateOpen: (open: boolean) => void;
  setEditRecord: (record: ConfigurationRecord | null) => void;
  setViewRecord: (record: ConfigurationRecord | null) => void;
  setDeleteRecord: (record: ConfigurationRecord | null) => void;
  toggleSelectedId: (id: string) => void;
  clearSelection: () => void;
}

export const useConfigurationUiStore = create<ConfigurationUiState>((set) => ({
  createOpen: false,
  editRecord: null,
  viewRecord: null,
  deleteRecord: null,
  selectedIds: [],
  setCreateOpen: (open) => set({ createOpen: open }),
  setEditRecord: (record) => set({ editRecord: record }),
  setViewRecord: (record) => set({ viewRecord: record }),
  setDeleteRecord: (record) => set({ deleteRecord: record }),
  toggleSelectedId: (id) =>
    set((state) => ({
      selectedIds: state.selectedIds.includes(id)
        ? state.selectedIds.filter((selectedId) => selectedId !== id)
        : [...state.selectedIds, id],
    })),
  clearSelection: () => set({ selectedIds: [] }),
}));

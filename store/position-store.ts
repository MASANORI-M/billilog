import { create } from 'zustand';
import type { Position } from '@/types/models';
import * as positionRepo from '@/lib/repositories/positions';

interface PositionState {
  positions: Position[];
  selectedPosition: Position | null;
  isLoading: boolean;

  fetchPositions: () => Promise<void>;
  addPosition: (data: Omit<Position, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Position>;
  updatePosition: (id: string, data: Partial<Omit<Position, 'id' | 'createdAt' | 'updatedAt'>>) => Promise<void>;
  deletePosition: (id: string) => Promise<void>;
  setSelectedPosition: (position: Position | null) => void;
}

export const usePositionStore = create<PositionState>((set) => ({
  positions: [],
  selectedPosition: null,
  isLoading: false,

  fetchPositions: async () => {
    set({ isLoading: true });
    const positions = await positionRepo.getAllPositions();
    set({ positions, isLoading: false });
  },

  addPosition: async (data) => {
    const position = await positionRepo.createPosition(data);
    set((state) => ({ positions: [position, ...state.positions] }));
    return position;
  },

  updatePosition: async (id, data) => {
    await positionRepo.updatePosition(id, data);
    // DBから最新を取得して反映
    const updated = await positionRepo.getPositionById(id);
    if (updated) {
      set((state) => ({
        positions: state.positions.map((p) => (p.id === id ? updated : p)),
        selectedPosition:
          state.selectedPosition?.id === id ? updated : state.selectedPosition,
      }));
    }
  },

  deletePosition: async (id) => {
    await positionRepo.deletePosition(id);
    set((state) => ({
      positions: state.positions.filter((p) => p.id !== id),
      selectedPosition:
        state.selectedPosition?.id === id ? null : state.selectedPosition,
    }));
  },

  setSelectedPosition: (position) => {
    set({ selectedPosition: position });
  },
}));

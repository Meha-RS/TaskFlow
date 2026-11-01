import { create } from 'zustand';
import type { Task } from '../types';

interface StoreState {
  tasks: Task[];
  search: string;
  selectedColumn: string;
  setTasks: (newTasks: Task[]) => void;
  setSearch: (newSearch: string) => void;
  setSelectedColumn: (columnId: string) => void;
}

export const useStore = create<StoreState>((set) => ({
  tasks: [],
  search: '',
  selectedColumn: 'all',
  
  setTasks: (newTasks) => set({ tasks: newTasks }),
  setSearch: (newSearch) => set({ search: newSearch }),
  setSelectedColumn: (columnId) => set({ selectedColumn: columnId }),
}));
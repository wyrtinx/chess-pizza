import { create } from 'zustand';

interface CartPanelState {
  open: boolean;
  show: () => void;
  hide: () => void;
}

export const useCartPanel = create<CartPanelState>()((set) => ({
  open: false,
  show: () => set({ open: true }),
  hide: () => set({ open: false }),
}));

import { create } from 'zustand';

type AppView = 'landing' | 'ocean';
type ModalType = 'none' | 'release' | 'pickup';

interface AppState {
  view: AppView;
  modal: ModalType;
  isMuted: boolean;
  setView: (view: AppView) => void;
  setModal: (modal: ModalType) => void;
  toggleMute: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  view: 'landing',
  modal: 'none',
  isMuted: false,
  setView: (view) => set({ view }),
  setModal: (modal) => set({ modal }),
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
}));

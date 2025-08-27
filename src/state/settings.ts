import create from 'zustand';

type SettingsState = {
  autoLockMs: number;
  lastInteractionAt: number;
  setAutoLockMs: (ms: number) => void;
  markInteraction: () => void;
};

export const useSettingsStore = create<SettingsState>((set) => ({
  autoLockMs: 30_000,
  lastInteractionAt: Date.now(),
  setAutoLockMs: (ms) => set({ autoLockMs: ms }),
  markInteraction: () => set({ lastInteractionAt: Date.now() }),
}));

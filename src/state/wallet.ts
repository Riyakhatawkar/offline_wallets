import create from 'zustand';

type WalletState = {
  balanceCents: number;
  applyOutgoing: (amountCents: number) => void;
  applyIncoming: (amountCents: number) => void;
  reset: () => void;
};

export const useWalletStore = create<WalletState>((set) => ({
  balanceCents: 0,
  applyOutgoing: (amountCents) => set((s) => ({ balanceCents: s.balanceCents - amountCents })),
  applyIncoming: (amountCents) => set((s) => ({ balanceCents: s.balanceCents + amountCents })),
  reset: () => set({ balanceCents: 0 }),
}));

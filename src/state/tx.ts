import create from 'zustand';
import { TxStatus } from '../types';

type TxItem = {
  id: string;
  status: TxStatus;
  raw: string;
  counterpartyPhone: string;
  amountCents: number;
  direction: 'SENT' | 'RECEIVED';
};

type TxState = {
  items: Record<string, TxItem>;
  upsert: (tx: TxItem) => void;
  setStatus: (id: string, status: TxStatus) => void;
};

export const useTxStore = create<TxState>((set) => ({
  items: {},
  upsert: (tx) => set((s) => ({ items: { ...s.items, [tx.id]: tx } })),
  setStatus: (id, status) => set((s) => ({ items: { ...s.items, [id]: { ...s.items[id], status } } })),
}));

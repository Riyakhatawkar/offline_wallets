import create from 'zustand';

type AuthState = {
  locked: boolean;
  pinHash?: string;
  lock: () => void;
  unlock: (pin: string) => boolean;
  setPin: (pin: string) => void;
};

function hashPin(pin: string): string {
  // Simple local hash placeholder; replace with stronger KDF if needed
  return Buffer.from(pin).toString('base64');
}

export const useAuthStore = create<AuthState>((set, get) => ({
  locked: true,
  pinHash: undefined,
  lock: () => set({ locked: true }),
  unlock: (pin: string) => {
    const ok = get().pinHash ? get().pinHash === hashPin(pin) : false;
    if (ok) set({ locked: false });
    return ok;
  },
  setPin: (pin: string) => set({ pinHash: hashPin(pin) }),
}));

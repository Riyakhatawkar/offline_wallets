import { AppState } from 'react-native';
import { useSettingsStore } from './state/settings';
import { useAuthStore } from './state/auth';

// Simple inactivity lock hook. Importing this file attaches listeners when app mounts.
let lastInteraction = Date.now();

AppState.addEventListener('change', (state) => {
  if (state === 'active') {
    lastInteraction = Date.now();
  }
});

setInterval(() => {
  const autoLockMs = useSettingsStore.getState().autoLockMs;
  if (!useAuthStore.getState().locked && Date.now() - lastInteraction > autoLockMs) {
    useAuthStore.getState().lock();
  }
}, 1000);

export function markInteraction() {
  lastInteraction = Date.now();
}

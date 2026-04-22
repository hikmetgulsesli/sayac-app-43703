export const MAX_VALUE = 999999;
export const MIN_VALUE = -Infinity;
export const STORAGE_KEY = 'sayac-deger';

export interface CounterState {
  value: number;
  min: number;
  max: number;
}

export interface AppWindow {
  state: 'idle' | 'loading' | 'success' | 'error';
  counter: number;
  direction: 'up' | 'down' | 'reset';
  lastAction: null | 'increment' | 'decrement' | 'reset';
  localStorageStatus: 'ok' | 'error' | 'unavailable';
}

declare global {
  interface Window {
    app: AppWindow;
  }
}

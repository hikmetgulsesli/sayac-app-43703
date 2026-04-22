import { STORAGE_KEY } from '@/types';

export function loadCounter(): { value: number; status: 'ok' | 'error' | 'unavailable' } {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) {
      return { value: 0, status: 'ok' };
    }
    const parsed = parseInt(stored, 10);
    if (isNaN(parsed)) {
      return { value: 0, status: 'ok' };
    }
    return { value: parsed, status: 'ok' };
  } catch {
    return { value: 0, status: 'error' };
  }
}

export function saveCounter(value: number): 'ok' | 'error' | 'unavailable' {
  try {
    localStorage.setItem(STORAGE_KEY, String(value));
    return 'ok';
  } catch {
    return 'error';
  }
}

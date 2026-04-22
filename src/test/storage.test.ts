import { describe, it, expect, beforeEach } from 'vitest';
import { loadCounter, saveCounter } from '@/utils/storage';
import { STORAGE_KEY } from '@/types';

const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => { store[key] = value; },
    removeItem: (key: string) => { delete store[key]; },
    clear: () => { store = {}; },
  };
})();
Object.defineProperty(window, 'localStorage', { value: localStorageMock });

describe('storage utils', () => {
  beforeEach(() => {
    localStorageMock.clear();
  });

  describe('loadCounter', () => {
    it('returns 0 when nothing is stored', () => {
      const { value, status } = loadCounter();
      expect(value).toBe(0);
      expect(status).toBe('ok');
    });

    it('loads stored value', () => {
      localStorageMock.setItem(STORAGE_KEY, '42');
      const { value, status } = loadCounter();
      expect(value).toBe(42);
      expect(status).toBe('ok');
    });

    it('returns 0 for invalid stored value', () => {
      localStorageMock.setItem(STORAGE_KEY, 'not-a-number');
      const { value, status } = loadCounter();
      expect(value).toBe(0);
      expect(status).toBe('ok');
    });
  });

  describe('saveCounter', () => {
    it('saves value to localStorage', () => {
      const status = saveCounter(99);
      expect(status).toBe('ok');
      expect(localStorageMock.getItem(STORAGE_KEY)).toBe('99');
    });

    it('saves negative values', () => {
      const status = saveCounter(-5);
      expect(status).toBe('ok');
      expect(localStorageMock.getItem(STORAGE_KEY)).toBe('-5');
    });

    it('saves 0', () => {
      const status = saveCounter(0);
      expect(status).toBe('ok');
      expect(localStorageMock.getItem(STORAGE_KEY)).toBe('0');
    });
  });
});

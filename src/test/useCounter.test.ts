import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCounter } from '@/hooks/useCounter';

// Mock localStorage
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

describe('useCounter', () => {
  beforeEach(() => {
    localStorageMock.clear();
    window.app = {} as any;
  });

  it('starts at 0', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.value).toBe(0);
  });

  it('increments by 1', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.increment());
    expect(result.current.value).toBe(1);
  });

  it('decrements by 1', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.increment());
    act(() => result.current.increment());
    act(() => result.current.decrement());
    expect(result.current.value).toBe(1);
  });

  it('decrements below zero', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.decrement());
    expect(result.current.value).toBe(-1);
  });

  it('resets to 0', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.increment());
    act(() => result.current.increment());
    act(() => result.current.increment());
    act(() => result.current.reset());
    expect(result.current.value).toBe(0);
  });

  it('does not increment past 999999', () => {
    // Set to max
    localStorageMock.setItem('sayac-deger', '999999');
    const { result } = renderHook(() => useCounter());
    // Override to max
    act(() => {
      result.current.increment();
    });
    expect(result.current.value).toBe(999999);
  });

  it('persists value to localStorage on increment', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.increment());
    expect(localStorageMock.getItem('sayac-deger')).toBe('1');
  });

  it('loads from localStorage on mount', () => {
    localStorageMock.setItem('sayac-deger', '42');
    const { result } = renderHook(() => useCounter());
    expect(result.current.value).toBe(42);
  });

  it('sets direction to up on increment', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.increment());
    expect(result.current.direction).toBe('up');
  });

  it('sets direction to down on decrement', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.decrement());
    expect(result.current.direction).toBe('down');
  });

  it('sets direction to reset on reset', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.reset());
    expect(result.current.direction).toBe('reset');
  });

  it('sets lastAction to increment on increment', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.increment());
    expect(result.current.lastAction).toBe('increment');
  });

  it('sets lastAction to decrement on decrement', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.decrement());
    expect(result.current.lastAction).toBe('decrement');
  });

  it('sets lastAction to reset on reset', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.reset());
    expect(result.current.lastAction).toBe('reset');
  });

  it('isMaxReached is true at 999999', () => {
    localStorageMock.setItem('sayac-deger', '999999');
    const { result } = renderHook(() => useCounter());
    expect(result.current.isMaxReached).toBe(true);
  });

  it('isMaxReached is false below 999999', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.isMaxReached).toBe(false);
  });

  it('updates window.app on value change', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.increment());
    expect(window.app.counter).toBe(1);
    expect(window.app.lastAction).toBe('increment');
    expect(window.app.direction).toBe('up');
  });
});

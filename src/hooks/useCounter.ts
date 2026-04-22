import { useState, useEffect, useCallback } from 'react';
import { MAX_VALUE } from '@/types';
import { loadCounter, saveCounter } from '@/utils/storage';

export type CounterDirection = 'up' | 'down' | 'reset';
export type LastAction = 'increment' | 'decrement' | 'reset' | null;

export interface UseCounterReturn {
  value: number;
  direction: CounterDirection;
  lastAction: LastAction;
  localStorageStatus: 'ok' | 'error' | 'unavailable';
  isMaxReached: boolean;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export function useCounter(): UseCounterReturn {
  const [value, setValue] = useState<number>(0);
  const [direction, setDirection] = useState<CounterDirection>('up');
  const [lastAction, setLastAction] = useState<LastAction>(null);
  const [localStorageStatus, setLocalStorageStatus] = useState<'ok' | 'error' | 'unavailable'>('ok');

  useEffect(() => {
    const { value: loaded, status } = loadCounter();
    setValue(loaded);
    setLocalStorageStatus(status);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    window.app = {
      state: 'idle',
      counter: value,
      direction,
      lastAction,
      localStorageStatus,
    };
  }, [value, direction, lastAction, localStorageStatus]);

  const increment = useCallback(() => {
    setValue((prev) => {
      if (prev >= MAX_VALUE) return prev;
      const next = prev + 1;
      const status = saveCounter(next);
      setLocalStorageStatus(status);
      return next;
    });
    setDirection('up');
    setLastAction('increment');
  }, []);

  const decrement = useCallback(() => {
    setValue((prev) => {
      const next = prev - 1;
      const status = saveCounter(next);
      setLocalStorageStatus(status);
      return next;
    });
    setDirection('down');
    setLastAction('decrement');
  }, []);

  const reset = useCallback(() => {
    setValue(0);
    const status = saveCounter(0);
    setLocalStorageStatus(status);
    setDirection('reset');
    setLastAction('reset');
  }, []);

  return {
    value,
    direction,
    lastAction,
    localStorageStatus,
    isMaxReached: value >= MAX_VALUE,
    increment,
    decrement,
    reset,
  };
}

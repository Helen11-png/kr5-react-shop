import { useEffect, useState } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage';

// Как useState, но значение хранится ещё и в localStorage.
// Начальное значение читается один раз (функция в useState), запись — в useEffect.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => loadFromStorage(key, initialValue));

  useEffect(() => {
    saveToStorage(key, value);
  }, [key, value]);

  return [value, setValue];
}

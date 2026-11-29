import { browser } from '$app/env';

export const getFromStorage = <T>(key: string, fallback: T): T => {
  if (!browser) return fallback;
  const item = localStorage.getItem(key);
  if (!item) return fallback;

  try {
    return JSON.parse(item);
  } catch (error) {
    console.error(error);
    return fallback;
  }
};

export const saveToStorage = <T>(key: string, value: T): void => {
  if (!browser) return;
  localStorage.setItem(key, JSON.stringify(value));
};

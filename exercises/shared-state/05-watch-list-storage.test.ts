import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { loadWatchList, saveWatchList, WATCH_LIST_KEY } from './05-watch-list-storage.ts';
import { dune, theLastOfUs } from './data.ts';
import { createFakeLocalStorage } from './fake-local-storage.ts';

// Elke test begint met een lege nep-localStorage, en ruimt die daarna weer op.
beforeEach(() => {
  vi.stubGlobal('localStorage', createFakeLocalStorage());
});

afterEach(() => {
  vi.unstubAllGlobals();
});

// Zo doen de tests alsof de code op de server draait: daar bestaat localStorage niet.
const pretendServer = (): void => {
  vi.stubGlobal('localStorage', undefined);
};

describe('5a. saveWatchList', () => {
  it('bewaart de items als JSON onder de juiste key', () => {
    saveWatchList([dune, theLastOfUs]);
    expect(localStorage.getItem(WATCH_LIST_KEY)).toBe(JSON.stringify([dune, theLastOfUs]));
  });

  it('crasht niet op de server', () => {
    pretendServer();
    expect(() => saveWatchList([dune])).not.toThrow();
  });
});

describe('5b. loadWatchList', () => {
  it('geeft terug wat er bewaard is', () => {
    localStorage.setItem(WATCH_LIST_KEY, JSON.stringify([dune, theLastOfUs]));
    expect(loadWatchList()).toEqual([dune, theLastOfUs]);
  });

  it('werkt samen met saveWatchList', () => {
    saveWatchList([theLastOfUs]);
    expect(loadWatchList()).toEqual([theLastOfUs]);
  });

  it('geeft [] als er nog niets bewaard is', () => {
    expect(loadWatchList()).toEqual([]);
  });

  it('geeft [] als er kapotte JSON staat', () => {
    localStorage.setItem(WATCH_LIST_KEY, '[{"id": 101,');
    expect(loadWatchList()).toEqual([]);
  });

  it('geeft [] als er geen array staat', () => {
    localStorage.setItem(WATCH_LIST_KEY, JSON.stringify({ id: 101 }));
    expect(loadWatchList()).toEqual([]);
  });

  it('geeft [] op de server', () => {
    pretendServer();
    expect(loadWatchList()).toEqual([]);
  });
});

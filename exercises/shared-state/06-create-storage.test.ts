import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createStorage } from './06-create-storage.ts';
import { dune } from './data.ts';
import { createFakeLocalStorage } from './fake-local-storage.ts';

beforeEach(() => {
  vi.stubGlobal('localStorage', createFakeLocalStorage());
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const pretendServer = (): void => {
  vi.stubGlobal('localStorage', undefined);
};

describe('6a. save', () => {
  it('bewaart de waarde als JSON onder de eigen key', () => {
    const volume = createStorage('volume', 50);
    volume.save(80);
    expect(localStorage.getItem('volume')).toBe('80');
  });

  it('crasht niet op de server', () => {
    const volume = createStorage('volume', 50);
    pretendServer();
    expect(() => volume.save(80)).not.toThrow();
  });
});

describe('6b. load', () => {
  it('geeft terug wat save bewaard heeft', () => {
    const recentSearches = createStorage<string[]>('recent-searches', []);
    recentSearches.save(['dune', 'wicked']);
    expect(recentSearches.load()).toEqual(['dune', 'wicked']);
  });

  it('werkt ook met objecten', () => {
    const lastViewed = createStorage('last-viewed', dune);
    lastViewed.save({ ...dune, title: 'Dune' });
    expect(lastViewed.load()).toEqual({ ...dune, title: 'Dune' });
  });

  it('geeft de fallback als er nog niets bewaard is', () => {
    expect(createStorage('volume', 50).load()).toBe(50);
  });

  it('geeft de fallback bij kapotte JSON', () => {
    localStorage.setItem('recent-searches', '["dune",');
    expect(createStorage<string[]>('recent-searches', []).load()).toEqual([]);
  });

  it('geeft de fallback op de server', () => {
    const volume = createStorage('volume', 50);
    pretendServer();
    expect(volume.load()).toBe(50);
  });
});

describe('6. twee helpers', () => {
  it('met verschillende keys zitten elkaar niet in de weg', () => {
    const volume = createStorage('volume', 50);
    const recentSearches = createStorage<string[]>('recent-searches', []);
    volume.save(80);
    recentSearches.save(['barbie']);
    expect(volume.load()).toBe(80);
    expect(recentSearches.load()).toEqual(['barbie']);
  });

  it('kijken pas bij load en save of localStorage bestaat, niet bij het maken', () => {
    pretendServer();
    const volume = createStorage('volume', 50);
    vi.stubGlobal('localStorage', createFakeLocalStorage());
    volume.save(80);
    expect(volume.load()).toBe(80);
  });
});

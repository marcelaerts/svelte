import { flushSync } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { loadItems, STORAGE_KEY, StoredWatchList } from './07-stored-watch-list.svelte.ts';
import { dune, theLastOfUs, wicked } from './data.ts';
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

// Wat staat er nu echt in (de nep-)localStorage?
const readStored = (): unknown => JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');

describe('7a. loadItems', () => {
  it('geeft de bewaarde items terug', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([dune, wicked]));
    expect(loadItems()).toEqual([dune, wicked]);
  });

  it('geeft [] als er niets, kapotte JSON of geen array staat', () => {
    expect(loadItems()).toEqual([]);
    localStorage.setItem(STORAGE_KEY, '[{');
    expect(loadItems()).toEqual([]);
    localStorage.setItem(STORAGE_KEY, '"dune"');
    expect(loadItems()).toEqual([]);
  });

  it('geeft [] op de server', () => {
    pretendServer();
    expect(loadItems()).toEqual([]);
  });
});

describe('7b. starten met de bewaarde lijst', () => {
  it('een nieuwe lijst begint met wat er in localStorage staat', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([theLastOfUs]));
    const list = new StoredWatchList();
    expect(list.items).toEqual([theLastOfUs]);
    expect(list.has(theLastOfUs)).toBe(true);
  });

  it('is reactief: een effect ziet count veranderen', () => {
    const list = new StoredWatchList();
    const log: number[] = [];
    const stop = $effect.root(() => {
      $effect(() => {
        log.push(list.count);
      });
    });
    flushSync();

    list.add(dune);
    flushSync();
    stop();

    expect(log).toEqual([0, 1]);
  });
});

describe('7c. opslaan na elke wijziging', () => {
  it('add slaat de lijst op', () => {
    const list = new StoredWatchList();
    list.add(dune);
    list.add(wicked);
    expect(readStored()).toEqual([dune, wicked]);
  });

  it('remove slaat de lijst op', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([dune, wicked]));
    const list = new StoredWatchList();
    list.remove(dune);
    expect(readStored()).toEqual([wicked]);
  });

  it('twee keer toggle laat een lege lijst achter in localStorage', () => {
    const list = new StoredWatchList();
    list.toggle(theLastOfUs);
    list.toggle(theLastOfUs);
    expect(readStored()).toEqual([]);
  });

  it('na "herladen" van de pagina is de lijst er nog', () => {
    new StoredWatchList().add(dune);
    const afterReload = new StoredWatchList();
    expect(afterReload.items).toEqual([dune]);
  });

  it('werkt op de server zonder te crashen', () => {
    pretendServer();
    const list = new StoredWatchList();
    list.add(dune);
    expect(list.has(dune)).toBe(true);
  });
});

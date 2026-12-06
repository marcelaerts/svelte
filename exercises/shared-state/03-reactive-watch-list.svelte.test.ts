import { flushSync } from 'svelte';
import { describe, expect, it } from 'vitest';
import { WatchList } from './03-reactive-watch-list.svelte.ts';
import { dune, wicked } from './data.ts';

// Doet wat een component doet: elke keer dat `read` iets anders oplevert, wordt het opgeschreven.
// `$effect` draait opnieuw zodra reactieve waarden die erin gelezen worden veranderen.
// `flushSync` zegt: "voer wachtende effects nu meteen uit", zodat de test niet hoeft te wachten.
const watch = <T>(read: () => T): { log: T[]; stop: () => void } => {
  const log: T[] = [];
  const stop = $effect.root(() => {
    $effect(() => {
      log.push(read());
    });
  });
  flushSync();
  return { log, stop };
};

describe('3a. methodes overgenomen uit stap 2', () => {
  it('add, has, count, remove en toggle werken', () => {
    const list = new WatchList();
    list.add(dune);
    list.add(dune);
    expect(list.count).toBe(1);
    expect(list.has(dune)).toBe(true);
    list.remove(dune);
    expect(list.count).toBe(0);
    list.toggle(wicked);
    expect(list.has(wicked)).toBe(true);
  });
});

describe('3b. reactief met $state', () => {
  it('een effect ziet count veranderen na add', () => {
    const list = new WatchList();
    const { log, stop } = watch(() => list.count);

    list.add(dune);
    flushSync();
    list.add(wicked);
    flushSync();
    stop();

    expect(log).toEqual([0, 1, 2]);
  });

  it('een effect ziet count veranderen na remove', () => {
    const list = new WatchList();
    list.add(dune);
    list.add(wicked);
    const { log, stop } = watch(() => list.count);

    list.remove(dune);
    flushSync();
    stop();

    expect(log).toEqual([2, 1]);
  });

  it('een effect ziet has veranderen na toggle (zoals je knop "Mijn lijst")', () => {
    const list = new WatchList();
    const { log, stop } = watch(() => list.has(dune));

    list.toggle(dune);
    flushSync();
    list.toggle(dune);
    flushSync();
    stop();

    expect(log).toEqual([false, true, false]);
  });
});

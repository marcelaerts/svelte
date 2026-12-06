import { flushSync } from 'svelte';
import { beforeEach, describe, expect, it } from 'vitest';
import { WatchList } from './03-reactive-watch-list.svelte.ts';
import { clickMyListButton } from './04-page-a.ts';
import { clickRemoveButton, getMyListTitles } from './04-page-b.ts';
import { sharedList } from './04-shared-list.svelte.ts';
import { dune, wicked } from './data.ts';

// Een module draait maar één keer, dus sharedList blijft tussen tests bestaan. Daarom eerst leegmaken.
beforeEach(() => {
  sharedList.items = [];
});

describe('4a. één gedeelde lijst', () => {
  it('sharedList is een WatchList', () => {
    expect(sharedList).toBeInstanceOf(WatchList);
  });

  it('wat pagina A toevoegt, ziet pagina B', () => {
    clickMyListButton(dune);
    clickMyListButton(wicked);
    expect(getMyListTitles()).toEqual(['Dune: Part Two', 'Wicked']);
  });

  it('wat pagina B verwijdert, is ook weg voor pagina A', () => {
    clickMyListButton(dune);
    clickRemoveButton(dune);
    expect(sharedList.has(dune)).toBe(false);
  });

  it('pagina B reageert meteen als pagina A iets toevoegt', () => {
    const log: string[][] = [];
    const stop = $effect.root(() => {
      $effect(() => {
        log.push(getMyListTitles());
      });
    });
    flushSync();

    clickMyListButton(wicked);
    flushSync();
    stop();

    expect(log).toEqual([[], ['Wicked']]);
  });

  it('een eigen `new WatchList()` is een ándere lijst en ziet niets', () => {
    const otherList = new WatchList();
    clickMyListButton(dune);
    expect(otherList.has(dune)).toBe(false);
  });
});

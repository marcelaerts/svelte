import { describe, expect, it } from 'vitest';
import { isSameItem, WatchList } from './02-watch-list.ts';
import { dune, theLastOfUs, wicked } from './data.ts';

describe('2a. isSameItem', () => {
  it('is waar bij hetzelfde id en type, ook bij een kopie', () => {
    expect(isSameItem(dune, { ...dune })).toBe(true);
  });

  it('is niet waar bij een ander id', () => {
    expect(isSameItem(dune, wicked)).toBe(false);
  });

  it('is niet waar bij hetzelfde id maar een ander type', () => {
    expect(isSameItem(dune, theLastOfUs)).toBe(false);
  });
});

describe('2b. count', () => {
  it('is 0 bij een nieuwe lijst', () => {
    expect(new WatchList().count).toBe(0);
  });

  it('telt de items in de lijst', () => {
    const list = new WatchList();
    list.items = [dune, wicked];
    expect(list.count).toBe(2);
  });
});

describe('2c. has', () => {
  it('vindt een item dat in de lijst staat, ook via een kopie', () => {
    const list = new WatchList();
    list.items = [dune];
    expect(list.has({ ...dune })).toBe(true);
  });

  it('vindt geen serie met hetzelfde id als een film', () => {
    const list = new WatchList();
    list.items = [dune];
    expect(list.has(theLastOfUs)).toBe(false);
  });
});

describe('2d. add', () => {
  it('voegt items toe', () => {
    const list = new WatchList();
    list.add(dune);
    list.add(theLastOfUs);
    expect(list.items).toEqual([dune, theLastOfUs]);
  });

  it('voegt hetzelfde item niet twee keer toe', () => {
    const list = new WatchList();
    list.add(dune);
    list.add({ ...dune });
    expect(list.count).toBe(1);
  });
});

describe('2e. remove', () => {
  it('haalt alleen dat item eruit', () => {
    const list = new WatchList();
    list.items = [dune, wicked, theLastOfUs];
    list.remove(dune);
    expect(list.items).toEqual([wicked, theLastOfUs]);
  });

  it('doet niets als het item er niet in staat', () => {
    const list = new WatchList();
    list.items = [wicked];
    list.remove(dune);
    expect(list.items).toEqual([wicked]);
  });
});

describe('2f. toggle', () => {
  it('zet een item erin en de tweede keer er weer uit', () => {
    const list = new WatchList();
    list.toggle(dune);
    expect(list.has(dune)).toBe(true);
    list.toggle(dune);
    expect(list.has(dune)).toBe(false);
  });
});

describe('2. twee lijsten', () => {
  it('zijn los van elkaar', () => {
    const mine = new WatchList();
    const yours = new WatchList();
    mine.add(dune);
    expect(yours.count).toBe(0);
  });
});

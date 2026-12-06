import { describe, expect, it } from 'vitest';
import { addToList, getNewestFirst, sortByRating } from './03-mutation.ts';
import { movies } from './data.ts';

const ids = (list: { id: number }[]) => list.map((item) => item.id);

describe('3a. sortByRating', () => {
  it('hoogste score eerst', () => {
    const list = [...movies];
    expect(ids(sortByRating(list))).toEqual([101, 103, 102, 106, 105, 104]);
  });

  it('laat de originele lijst ongemoeid', () => {
    const list = [...movies];
    sortByRating(list);
    expect(ids(list)).toEqual([101, 102, 103, 104, 105, 106]);
  });
});

describe('3b. addToList', () => {
  it('zet de film achteraan', () => {
    const list = [movies[0]];
    expect(ids(addToList(list, movies[1]))).toEqual([101, 102]);
  });

  it('laat de originele lijst ongemoeid', () => {
    const list = [movies[0]];
    addToList(list, movies[1]);
    expect(ids(list)).toEqual([101]);
  });

  it('dubbele film: lijst blijft hetzelfde', () => {
    const list = [movies[0]];
    expect(ids(addToList(list, movies[0]))).toEqual([101]);
  });
});

describe('3c. getNewestFirst', () => {
  it('nieuw naar oud', () => {
    const oldToNew = [movies[2], movies[3], movies[0]];
    expect(ids(getNewestFirst(oldToNew))).toEqual([101, 104, 103]);
  });

  it('laat de originele lijst ongemoeid', () => {
    const oldToNew = [movies[2], movies[3], movies[0]];
    getNewestFirst(oldToNew);
    expect(ids(oldToNew)).toEqual([103, 104, 101]);
  });
});

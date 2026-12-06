import { describe, expect, it } from 'vitest';
import { sortByNewest, sortByRating, sortByTitle } from './05-sort.ts';
import { movies } from './data.ts';

const ids = (list: { id: number }[]) => list.map((item) => item.id);
const originalOrder = [101, 102, 103, 104, 105, 106];

describe('5a. sortByRating', () => {
  it('hoogste score eerst', () => {
    expect(ids(sortByRating(movies))).toEqual([101, 103, 102, 106, 105, 104]);
  });

  it('laat de originele array ongemoeid', () => {
    sortByRating(movies);
    expect(ids(movies)).toEqual(originalOrder);
  });
});

describe('5b. sortByTitle', () => {
  it('A tot Z', () => {
    expect(ids(sortByTitle(movies))).toEqual([105, 104, 101, 102, 103, 106]);
  });

  it('laat de originele array ongemoeid', () => {
    sortByTitle(movies);
    expect(ids(movies)).toEqual(originalOrder);
  });
});

describe('5c. sortByNewest', () => {
  it('nieuwste eerst', () => {
    expect(ids(sortByNewest(movies))).toEqual([106, 105, 102, 101, 104, 103]);
  });

  it('laat de originele array ongemoeid', () => {
    sortByNewest(movies);
    expect(ids(movies)).toEqual(originalOrder);
  });
});

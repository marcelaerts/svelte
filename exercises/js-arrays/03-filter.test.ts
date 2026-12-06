import { describe, expect, it } from 'vitest';
import { byGenre, excludeIds, getHighlyRated, withPoster } from './03-filter.ts';
import { movies } from './data.ts';

const ids = (list: { id: number }[]) => list.map((item) => item.id);

describe('3a. getHighlyRated', () => {
  it('vanaf 7.5', () => {
    expect(ids(getHighlyRated(movies, 7.5))).toEqual([101, 102, 103]);
  });

  it('vanaf 8 (8.0 telt mee)', () => {
    expect(ids(getHighlyRated(movies, 8))).toEqual([101, 103]);
  });

  it('verandert de originele array niet', () => {
    getHighlyRated(movies, 8);
    expect(movies).toHaveLength(6);
  });
});

describe('3b. withPoster', () => {
  it('laat films zonder poster weg', () => {
    expect(ids(withPoster(movies))).toEqual([101, 102, 104, 106]);
  });
});

describe('3c. byGenre', () => {
  it('sciencefiction (878)', () => {
    expect(ids(byGenre(movies, 878))).toEqual([101, 105]);
  });

  it('avontuur (12)', () => {
    expect(ids(byGenre(movies, 12))).toEqual([101, 104]);
  });

  it('onbekend genre geeft een lege array', () => {
    expect(byGenre(movies, 99)).toEqual([]);
  });
});

describe('3d. excludeIds', () => {
  it('laat de opgegeven ids weg', () => {
    expect(ids(excludeIds(movies, [101, 103]))).toEqual([102, 104, 105, 106]);
  });

  it('met een lege lijst blijft alles over', () => {
    expect(excludeIds(movies, [])).toHaveLength(6);
  });
});

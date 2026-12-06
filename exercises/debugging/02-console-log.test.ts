import { describe, expect, it } from 'vitest';
import { getMoviesWithGenre, getTotalRuntime, searchMovies } from './02-console-log.ts';
import { movies } from './data.ts';

const ids = (list: { id: number }[]) => list.map((item) => item.id);

describe('2a. getMoviesWithGenre', () => {
  it('sciencefiction (878)', () => {
    expect(ids(getMoviesWithGenre(movies, 878))).toEqual([101, 105]);
  });

  it('avontuur (12)', () => {
    expect(ids(getMoviesWithGenre(movies, 12))).toEqual([101, 104]);
  });
});

describe('2b. getTotalRuntime', () => {
  it('lege lijst is 0', () => {
    expect(getTotalRuntime([])).toBe(0);
  });

  it('één film', () => {
    expect(getTotalRuntime([movies[0]])).toBe(166);
  });

  it('alle films samen', () => {
    expect(getTotalRuntime(movies)).toBe(835);
  });
});

describe('2c. searchMovies', () => {
  it('kleine letters', () => {
    expect(ids(searchMovies(movies, 'dune'))).toEqual([101]);
  });

  it('hoofdletters maken niet uit', () => {
    expect(ids(searchMovies(movies, 'DUNE'))).toEqual([101]);
  });

  it('spaties eromheen maken niet uit', () => {
    expect(ids(searchMovies(movies, '  wicked '))).toEqual([106]);
  });

  it('lege zoekterm geeft alles', () => {
    expect(searchMovies(movies, '  ')).toHaveLength(6);
  });
});

import { describe, expect, it } from 'vitest';
import { getTopTitles, toGenreRow } from './08-chaining.ts';
import { movies } from './data.ts';

describe('8a. getTopTitles', () => {
  it('top 3 met poster', () => {
    expect(getTopTitles(movies, 3)).toEqual(['Dune: Part Two', 'Inside Out 2', 'Wicked']);
  });

  it('vraag je er meer dan er zijn, dan krijg je alles wat er is', () => {
    expect(getTopTitles(movies, 10)).toHaveLength(4);
  });

  it('laat de originele array ongemoeid', () => {
    getTopTitles(movies, 3);
    expect(movies.map((movie) => movie.id)).toEqual([101, 102, 103, 104, 105, 106]);
  });
});

describe('8b. toGenreRow', () => {
  it('maakt een rij voor avontuur (12)', () => {
    const row = toGenreRow(movies, 12, 'Avontuur');
    expect(row.id).toBe(12);
    expect(row.title).toBe('Avontuur');
    expect(row.items.map((movie) => movie.id)).toEqual([101, 104]);
  });

  it('sorteert op score: sciencefiction (878)', () => {
    expect(toGenreRow(movies, 878, 'Sci-fi').items.map((movie) => movie.id)).toEqual([101, 105]);
  });
});

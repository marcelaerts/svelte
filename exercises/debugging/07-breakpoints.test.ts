import { describe, expect, it } from 'vitest';
import { getPage, uniqueById } from './07-breakpoints.ts';
import { credits, movies } from './data.ts';

const ids = (list: { id: number }[]) => list.map((item) => item.id);

describe('7a. uniqueById', () => {
  it('houdt elk id één keer over', () => {
    expect(ids(uniqueById(credits))).toEqual([1, 2, 3]);
  });

  it('bewaart de eerste credit per id', () => {
    expect(uniqueById(credits).map((credit) => credit.character)).toEqual([
      'Paul Atreides',
      'Willy Wonka',
      'Laurie'
    ]);
  });
});

describe('7b. getPage', () => {
  it('pagina 1', () => {
    expect(ids(getPage(movies, 1, 2))).toEqual([101, 102]);
  });

  it('pagina 3 is de laatste', () => {
    expect(ids(getPage(movies, 3, 2))).toEqual([105, 106]);
  });

  it('pagina 4 is leeg', () => {
    expect(getPage(movies, 4, 2)).toEqual([]);
  });
});

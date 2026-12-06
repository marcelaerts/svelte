import { describe, expect, it } from 'vitest';
import { addToList, firstAndRest, getSummary, withMediaType } from './07-destructuring-spread.ts';
import { movies } from './data.ts';

describe('7a. getSummary', () => {
  it('titel met score', () => {
    expect(getSummary(movies[0])).toBe('Dune: Part Two (8.1)');
  });
});

describe('7b. withMediaType', () => {
  it('voegt media_type toe en houdt de rest', () => {
    expect(withMediaType(movies[3])).toEqual({ ...movies[3], media_type: 'movie' });
  });

  it('verandert de originele film niet', () => {
    withMediaType(movies[3]);
    expect(movies[3]).not.toHaveProperty('media_type');
  });
});

describe('7c. addToList', () => {
  const list = [movies[0]];

  it('voegt een nieuwe film achteraan toe', () => {
    expect(addToList(list, movies[1]).map((movie) => movie.id)).toEqual([101, 102]);
  });

  it('voegt geen dubbele toe', () => {
    expect(addToList(list, { ...movies[0] })).toHaveLength(1);
  });

  it('verandert de originele lijst niet', () => {
    addToList(list, movies[1]);
    expect(list).toHaveLength(1);
  });
});

describe('7d. firstAndRest', () => {
  it('splitst de eerste film af', () => {
    const { first, rest } = firstAndRest(movies);
    expect(first?.id).toBe(101);
    expect(rest.map((movie) => movie.id)).toEqual([102, 103, 104, 105, 106]);
  });

  it('werkt met een lege array', () => {
    expect(firstAndRest([])).toEqual({ first: undefined, rest: [] });
  });
});

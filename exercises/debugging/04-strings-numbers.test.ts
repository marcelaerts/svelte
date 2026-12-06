import { describe, expect, it } from 'vitest';
import { findById, getNextPageUrl, getTopRating } from './04-strings-numbers.ts';
import { movies } from './data.ts';

describe('4a. getTopRating', () => {
  it('lege lijst is 0', () => {
    expect(getTopRating([])).toBe(0);
  });

  it('cijfers onder de 10', () => {
    expect(getTopRating(['6', '8', '7'])).toBe(8);
  });

  it('een 10 is het hoogste', () => {
    expect(getTopRating(['7', '10', '9'])).toBe(10);
  });
});

describe('4b. getNextPageUrl', () => {
  it('na pagina 1 komt pagina 2', () => {
    expect(getNextPageUrl('1')).toBe('/search?page=2');
  });

  it('na pagina 9 komt pagina 10', () => {
    expect(getNextPageUrl('9')).toBe('/search?page=10');
  });
});

describe('4c. findById', () => {
  it('id als getal', () => {
    expect(findById(movies, 103)?.title).toBe('Oppenheimer');
  });

  it('id als string uit de URL', () => {
    expect(findById(movies, '103')?.title).toBe('Oppenheimer');
  });

  it('onbekend id geeft undefined', () => {
    expect(findById(movies, '999')).toBeUndefined();
  });
});

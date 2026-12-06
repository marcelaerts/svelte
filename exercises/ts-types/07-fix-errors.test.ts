import { describe, expect, it } from 'vitest';
import {
  findMovieByParam,
  getPosterUrl,
  getSerieName,
  getYear,
  toMediaItem
} from './07-fix-errors.ts';
import { duneJson, oppenheimerJson, strangerThingsJson } from './data.ts';

describe('7a. getYear', () => {
  it('geeft een getal', () => {
    expect(getYear(duneJson)).toBe(2024);
  });
});

describe('7b. getSerieName', () => {
  it('de naam van de serie', () => {
    expect(getSerieName(strangerThingsJson)).toBe('Stranger Things');
  });
});

describe('7c. getPosterUrl', () => {
  it('met poster', () => {
    expect(getPosterUrl(duneJson)).toBe('https://image.tmdb.org/t/p/w500/dune.jpg');
  });

  it('zonder poster', () => {
    expect(getPosterUrl(oppenheimerJson)).toBe('/placeholder.jpg');
  });
});

describe('7d. toMediaItem', () => {
  it('een compleet MediaItem', () => {
    expect(toMediaItem(duneJson)).toEqual({
      id: 693134,
      posterUrl: 'https://image.tmdb.org/t/p/w500/dune.jpg',
      title: 'Dune: Part Two',
      type: 'movie'
    });
  });
});

describe('7e. findMovieByParam', () => {
  it('vindt de film met het id uit de url', () => {
    expect(findMovieByParam([duneJson, oppenheimerJson], { id: '872585' })).toBe(oppenheimerJson);
  });

  it('onbekend id geeft undefined', () => {
    expect(findMovieByParam([duneJson], { id: '1' })).toBeUndefined();
  });
});

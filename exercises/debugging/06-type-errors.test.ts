import { describe, expect, it } from 'vitest';
import {
  FALLBACK_IMAGE,
  getGenreName,
  getPosterUrl,
  getReleaseYear,
  getSerieLabel,
  IMAGE_URL,
  toMediaItem
} from './06-type-errors.ts';
import { genres, movies, series } from './data.ts';

describe('6a. getPosterUrl', () => {
  it('film met poster', () => {
    expect(getPosterUrl(movies[0])).toBe(`${IMAGE_URL}/dune.jpg`);
  });

  it('film zonder poster', () => {
    expect(getPosterUrl(movies[2])).toBe(FALLBACK_IMAGE);
  });
});

describe('6b. getSerieLabel', () => {
  it('naam met jaar', () => {
    expect(getSerieLabel(series[1])).toBe('Arcane (2021)');
  });
});

describe('6c. getReleaseYear', () => {
  it('jaar als getal', () => {
    expect(getReleaseYear(movies[0])).toBe(2024);
  });
});

describe('6d. getGenreName', () => {
  it('bekend genre', () => {
    expect(getGenreName(genres, 878)).toBe('Sciencefiction');
  });

  it('onbekend genre', () => {
    expect(getGenreName(genres, 999)).toBe('Onbekend');
  });
});

describe('6e. toMediaItem', () => {
  it('maakt een MediaItem', () => {
    expect(toMediaItem(movies[0])).toEqual({
      id: 101,
      image: '/dune.jpg',
      title: 'Dune: Part Two',
      year: 2024
    });
  });
});

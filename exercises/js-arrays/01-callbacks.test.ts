import { describe, expect, it } from 'vitest';
import { formatTitle, isHighlyRated, keepMovies } from './01-callbacks.ts';
import { movies } from './data.ts';

const ids = (list: { id: number }[]) => list.map((item) => item.id);

describe('1a. isHighlyRated', () => {
  it('Dune (8.1) is hoog gewaardeerd', () => {
    expect(isHighlyRated(movies[0])).toBe(true);
  });

  it('Barbie (7.0) niet', () => {
    expect(isHighlyRated(movies[3])).toBe(false);
  });
});

describe('1b. formatTitle', () => {
  it('geeft de titel door aan de callback', () => {
    expect(formatTitle(movies[0], (title) => title.toUpperCase())).toBe('DUNE: PART TWO');
  });

  it('werkt met elke callback', () => {
    expect(formatTitle(movies[3], (title) => `🎬 ${title}`)).toBe('🎬 Barbie');
  });
});

describe('1c. keepMovies', () => {
  it('werkt met isHighlyRated als callback', () => {
    expect(ids(keepMovies(movies, isHighlyRated))).toEqual([101, 102, 103]);
  });

  it('werkt met een arrow function als callback', () => {
    expect(ids(keepMovies(movies, (movie) => movie.poster_path === null))).toEqual([103, 105]);
  });
});

import { describe, expect, it } from 'vitest';
import { getPosterUrls, getTitles, toMovieCards } from './02-map.ts';
import { movies } from './data.ts';

describe('2a. getTitles', () => {
  it('geeft alle titels in dezelfde volgorde', () => {
    expect(getTitles(movies)).toEqual([
      'Dune: Part Two',
      'Inside Out 2',
      'Oppenheimer',
      'Barbie',
      'Alien: Romulus',
      'Wicked'
    ]);
  });

  it('geeft een lege array bij een lege array', () => {
    expect(getTitles([])).toEqual([]);
  });
});

describe('2b. toMovieCards', () => {
  it('maakt een kaart per film', () => {
    expect(toMovieCards(movies)).toHaveLength(6);
  });

  it('heeft id, titel en jaar als getal', () => {
    expect(toMovieCards(movies)[0]).toEqual({ id: 101, title: 'Dune: Part Two', year: 2024 });
    expect(toMovieCards(movies)[3]).toEqual({ id: 104, title: 'Barbie', year: 2023 });
  });
});

describe('2c. getPosterUrls', () => {
  it('maakt volledige URLs en gebruikt een placeholder bij null', () => {
    expect(getPosterUrls(movies)).toEqual([
      'https://image.tmdb.org/t/p/w500/dune.jpg',
      'https://image.tmdb.org/t/p/w500/inside-out.jpg',
      '/placeholder.svg',
      'https://image.tmdb.org/t/p/w500/barbie.jpg',
      '/placeholder.svg',
      'https://image.tmdb.org/t/p/w500/wicked.jpg'
    ]);
  });
});

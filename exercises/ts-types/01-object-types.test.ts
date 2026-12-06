/* eslint-disable @typescript-eslint/no-unused-vars -- typetests maken variabelen die alleen TypeScript controleert */
import { describe, expect, it } from 'vitest';
import type { MediaCard, MediaType, Movie } from './01-object-types.ts';
import { duneJson, oppenheimerJson } from './data.ts';

describe('1a. Movie', () => {
  it('een film met poster past', () => {
    const movie: Movie = duneJson;
    expect(movie.title).toBe('Dune: Part Two');
  });

  it('een film zonder poster (null) past ook', () => {
    const movie: Movie = oppenheimerJson;
    expect(movie.poster_path).toBeNull();
  });

  it('elk veld heeft het juiste type', () => {
    const read = (movie: Movie) => {
      const id: number = movie.id;
      const title: string = movie.title;
      const overview: string = movie.overview;
      const poster: string | null = movie.poster_path;
      const date: string = movie.release_date;
      const score: number = movie.vote_average;
    };
  });

  it('een score als tekst mag niet', () => {
    // @ts-expect-error vote_average moet een getal zijn
    const movie: Movie = { ...duneJson, vote_average: '8.1' };
  });

  it('een film zonder titel mag niet', () => {
    const { title, ...withoutTitle } = duneJson;
    // @ts-expect-error title ontbreekt
    const movie: Movie = withoutTitle;
  });

  it('poster_path is niet altijd een string', () => {
    // @ts-expect-error poster_path kan ook null zijn
    const getPoster = (movie: Movie): string => movie.poster_path;
  });
});

describe('1b. MediaType', () => {
  it("'movie' en 'serie' mogen", () => {
    const types: MediaType[] = ['movie', 'serie'];
    expect(types).toHaveLength(2);
  });

  it('een andere string mag niet', () => {
    // @ts-expect-error 'film' is geen MediaType
    const type: MediaType = 'film';
  });

  it("TypeScript weet dat 'tv' nooit kan", () => {
    // @ts-expect-error deze vergelijking is altijd false, dus TypeScript waarschuwt
    const isTv = (type: MediaType): boolean => type === 'tv';
  });
});

describe('1c. MediaCard', () => {
  it('een kaartje met subtitle past', () => {
    const card: MediaCard = { id: 1, subtitle: '2024', title: 'Dune', type: 'movie' };
    expect(card.subtitle).toBe('2024');
  });

  it('een kaartje zonder subtitle past ook', () => {
    const card: MediaCard = { id: 1, title: 'Dune', type: 'movie' };
    expect(card.subtitle).toBeUndefined();
  });

  it('type moet een MediaType zijn', () => {
    // @ts-expect-error 'film' is geen MediaType
    const card: MediaCard = { id: 1, title: 'Dune', type: 'film' };
  });

  it('subtitle is niet altijd een string', () => {
    // @ts-expect-error subtitle kan ontbreken
    const getSubtitle = (card: MediaCard): string => card.subtitle;
  });
});

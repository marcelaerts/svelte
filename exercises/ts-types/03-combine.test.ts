/* eslint-disable @typescript-eslint/no-unused-vars -- typetests maken variabelen die alleen TypeScript controleert */
import { describe, expect, it } from 'vitest';
import {
  getDisplayName,
  isMedia,
  type MovieResult,
  type PersonResult,
  type SearchResult,
  type SerieResult
} from './03-combine.ts';
import { duneJson, strangerThingsJson, zendayaJson } from './data.ts';

describe('3a. MovieResult', () => {
  it('een film met media_type movie past', () => {
    const result: MovieResult = { ...duneJson, media_type: 'movie' };
    expect(result.title).toBe('Dune: Part Two');
  });

  it('een ander media_type mag niet', () => {
    // @ts-expect-error een film heeft media_type 'movie'
    const result: MovieResult = { ...duneJson, media_type: 'tv' };
  });

  it('zonder media_type mag niet', () => {
    // @ts-expect-error media_type ontbreekt
    const result: MovieResult = duneJson;
  });
});

describe('3b. SerieResult', () => {
  it('een serie met media_type tv past', () => {
    const result: SerieResult = { ...strangerThingsJson, media_type: 'tv' };
    expect(result.name).toBe('Stranger Things');
  });

  it("'serie' is hier fout: TMDB zegt 'tv'", () => {
    // @ts-expect-error TMDB gebruikt 'tv'
    const result: SerieResult = { ...strangerThingsJson, media_type: 'serie' };
  });
});

describe('3c. PersonResult', () => {
  it('een persoon met media_type person past', () => {
    const result: PersonResult = { ...zendayaJson, media_type: 'person' };
    expect(result.name).toBe('Zendaya');
  });

  it('een persoon heeft geen poster_path', () => {
    // @ts-expect-error personen hebben profile_path
    const getPoster = (result: PersonResult) => result.poster_path;
  });
});

describe('3d. SearchResult', () => {
  it('een onbekend media_type mag niet', () => {
    // @ts-expect-error 'book' bestaat niet
    const result: SearchResult = { ...duneJson, media_type: 'book' };
  });

  it('zonder check weet TypeScript niet of er een title is', () => {
    // @ts-expect-error alleen films hebben een title
    const getTitle = (result: SearchResult): string => result.title;
  });

  it('na een check op media_type kent TypeScript het precieze type', () => {
    const getDate = (result: SearchResult): string => {
      if (result.media_type === 'movie') return result.release_date;
      if (result.media_type === 'tv') return result.first_air_date;
      return result.known_for_department;
    };
  });
});

describe('3e. getDisplayName', () => {
  it('film: title', () => {
    const result: SearchResult = { ...duneJson, media_type: 'movie' };
    expect(getDisplayName(result)).toBe('Dune: Part Two');
  });

  it('serie: name', () => {
    const result: SearchResult = { ...strangerThingsJson, media_type: 'tv' };
    expect(getDisplayName(result)).toBe('Stranger Things');
  });

  it('persoon: name', () => {
    const result: SearchResult = { ...zendayaJson, media_type: 'person' };
    expect(getDisplayName(result)).toBe('Zendaya');
  });
});

describe('3f. isMedia', () => {
  const searchResults: SearchResult[] = [
    { ...duneJson, media_type: 'movie' },
    { ...strangerThingsJson, media_type: 'tv' },
    { ...zendayaJson, media_type: 'person' }
  ];

  it('true voor films en series, false voor personen', () => {
    expect(searchResults.map(isMedia)).toEqual([true, true, false]);
  });

  it('na .filter(isMedia) weet TypeScript dat er geen personen meer zijn', () => {
    const media = searchResults.filter(isMedia);
    const posters: (string | null)[] = media.map((result) => result.poster_path);
    expect(posters).toEqual(['/dune.jpg', '/stranger-things.jpg']);
  });
});

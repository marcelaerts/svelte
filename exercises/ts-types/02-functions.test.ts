/* eslint-disable @typescript-eslint/no-unused-vars -- typetests maken variabelen die alleen TypeScript controleert */
import { describe, expect, it } from 'vitest';
import {
  formatAll,
  formatTitle,
  imageUrl,
  type ImageSize,
  type MovieFormatter
} from './02-functions.ts';
import { duneJson, oppenheimerJson, strangerThingsJson } from './data.ts';

describe('2a. formatTitle', () => {
  it('geeft een string terug', () => {
    const title: string = formatTitle(duneJson);
    expect(title).toBe('Dune: Part Two (2024)');
  });

  it('accepteert alleen films', () => {
    // @ts-expect-error een serie heeft geen title en geen release_date
    const format = () => formatTitle(strangerThingsJson);
  });
});

describe('2b. ImageSize', () => {
  it('de drie formaten mogen', () => {
    const sizes: ImageSize[] = ['w185', 'w500', 'original'];
    expect(sizes).toHaveLength(3);
  });

  it('een ander formaat mag niet', () => {
    // @ts-expect-error 'w9999' bestaat niet
    const size: ImageSize = 'w9999';
  });
});

describe('2c. imageUrl', () => {
  it('met size', () => {
    const url: string | null = imageUrl('/dune.jpg', 'w185');
    expect(url).toBe('https://image.tmdb.org/t/p/w185/dune.jpg');
  });

  it('zonder size wordt het w500', () => {
    expect(imageUrl('/dune.jpg')).toBe('https://image.tmdb.org/t/p/w500/dune.jpg');
  });

  it('zonder pad geeft null', () => {
    expect(imageUrl(null)).toBeNull();
  });

  it('de url is niet altijd een string', () => {
    // @ts-expect-error de url kan ook null zijn
    const url: string = imageUrl('/dune.jpg');
  });

  it('alleen bekende formaten', () => {
    // @ts-expect-error 'groot' is geen ImageSize
    const getUrl = () => imageUrl('/dune.jpg', 'groot');
  });

  it('het pad is een string of null', () => {
    // @ts-expect-error een getal is geen pad
    const getUrl = () => imageUrl(42);
  });
});

describe('2d. MovieFormatter', () => {
  it('een arrow function past op MovieFormatter', () => {
    const shout: MovieFormatter = (movie) => movie.title.toUpperCase();
    expect(shout(duneJson)).toBe('DUNE: PART TWO');
  });

  it('een MovieFormatter geeft een string terug', () => {
    // @ts-expect-error vote_average is een getal, geen string
    const getScore: MovieFormatter = (movie) => movie.vote_average;
  });
});

describe('2e. formatAll', () => {
  it('met formatTitle', () => {
    expect(formatAll([duneJson, oppenheimerJson], formatTitle)).toEqual([
      'Dune: Part Two (2024)',
      'Oppenheimer (2023)'
    ]);
  });

  it('met een eigen arrow function', () => {
    expect(formatAll([duneJson, oppenheimerJson], (movie) => movie.title)).toEqual([
      'Dune: Part Two',
      'Oppenheimer'
    ]);
  });

  it('imageUrl past niet als MovieFormatter', () => {
    // @ts-expect-error imageUrl krijgt een pad, geen Movie
    const formatAllUrls = () => formatAll([duneJson], imageUrl);
  });
});

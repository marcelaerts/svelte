/* eslint-disable @typescript-eslint/no-unused-vars -- typetests maken variabelen die alleen TypeScript controleert */
import { describe, expect, it } from 'vitest';
import {
  applyUpdate,
  type MovieCardProps,
  type MoviePreview,
  type MovieUpdate
} from './06-utility-types.ts';
import { duneJson } from './data.ts';
import type { Movie } from './types/index.ts';

const DUNE: Movie = duneJson;

describe('6a. MovieCardProps', () => {
  it('id, title en poster_path passen', () => {
    const props: MovieCardProps = { id: 1, poster_path: null, title: 'Dune' };
    expect(props.title).toBe('Dune');
  });

  it('een hele Movie past ook (extra velden in een variabele zijn oké)', () => {
    const props: MovieCardProps = DUNE;
    expect(props.poster_path).toBe('/dune.jpg');
  });

  it('een kaartje heeft geen overview', () => {
    // @ts-expect-error overview hoort niet bij een kaartje
    const props: MovieCardProps = { id: 1, overview: '', poster_path: null, title: 'Dune' };
  });

  it('poster_path mag niet ontbreken', () => {
    // @ts-expect-error poster_path ontbreekt
    const props: MovieCardProps = { id: 1, title: 'Dune' };
  });
});

describe('6b. MoviePreview', () => {
  it('een film zonder overview past', () => {
    const { overview, ...rest } = DUNE;
    const preview: MoviePreview = rest;
    expect(preview.release_date).toBe('2024-02-27');
  });

  it('een preview heeft geen overview', () => {
    // @ts-expect-error overview is weggelaten
    const getOverview = (preview: MoviePreview): string => preview.overview;
  });

  it('de andere velden zijn nog steeds verplicht', () => {
    // @ts-expect-error title en de andere velden ontbreken
    const preview: MoviePreview = { id: 1 };
  });
});

describe('6c. MovieUpdate', () => {
  it('één veld past', () => {
    const update: MovieUpdate = { title: 'Dune 2' };
    const title: string | undefined = update.title;
    expect(title).toBe('Dune 2');
  });

  it('een leeg object past ook', () => {
    const update: MovieUpdate = {};
    expect(update.vote_average).toBeUndefined();
  });

  it('de velden houden hun type', () => {
    // @ts-expect-error vote_average blijft een getal
    const update: MovieUpdate = { vote_average: 'hoog' };
  });

  it('een onbekend veld mag niet', () => {
    // @ts-expect-error rating bestaat niet op Movie
    const update: MovieUpdate = { rating: 5 };
  });
});

describe('6d. applyUpdate', () => {
  it('past de velden aan', () => {
    expect(applyUpdate(DUNE, { title: 'Dune 2', vote_average: 9 })).toEqual({
      ...duneJson,
      title: 'Dune 2',
      vote_average: 9
    });
  });

  it('verandert de originele film niet', () => {
    applyUpdate(DUNE, { title: 'Dune 2' });
    expect(DUNE.title).toBe('Dune: Part Two');
  });
});

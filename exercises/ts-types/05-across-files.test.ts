/* eslint-disable @typescript-eslint/no-unused-vars -- typetests maken variabelen die alleen TypeScript controleert */
import { describe, expect, it } from 'vitest';
import { getCreditNames } from './05-across-files.ts';
import { duneJson, strangerThingsJson, zendayaJson } from './data.ts';
import type { PersonDetails, Serie, SerieResult } from './types/index.ts';

describe('5a. Serie en SerieResult', () => {
  it('een serie past', () => {
    const serie: Serie = strangerThingsJson;
    expect(serie.first_air_date).toBe('2016-07-15');
  });

  it('een SerieResult heeft media_type tv', () => {
    const result: SerieResult = { ...strangerThingsJson, media_type: 'tv' };
    expect(result.media_type).toBe('tv');
  });

  it("media_type 'movie' mag niet bij een serie", () => {
    // @ts-expect-error een serie heeft media_type 'tv'
    const result: SerieResult = { ...strangerThingsJson, media_type: 'movie' };
  });
});

describe('5b. PersonDetails', () => {
  it('films en series in cast passen', () => {
    const person: PersonDetails = {
      biography: 'Zendaya is een Amerikaanse actrice.',
      combined_credits: {
        cast: [
          { ...duneJson, media_type: 'movie' },
          { ...strangerThingsJson, media_type: 'tv' }
        ]
      },
      name: 'Zendaya'
    };
    expect(person.combined_credits.cast).toHaveLength(2);
  });

  it('een persoon hoort niet in cast', () => {
    const person: PersonDetails = {
      biography: '',
      // @ts-expect-error cast bevat alleen films en series
      combined_credits: { cast: [{ ...zendayaJson, media_type: 'person' }] },
      name: 'Zendaya'
    };
  });

  it('na een check op media_type kent TypeScript het type van een credit', () => {
    const getDates = (person: PersonDetails): string[] =>
      person.combined_credits.cast.map((credit) =>
        credit.media_type === 'movie' ? credit.release_date : credit.first_air_date
      );
  });
});

describe('5c. de barrel types/index.ts', () => {
  it('exporteert Serie, SerieResult en PersonDetails', () => {
    // Zie je hier "has no exported member"? Dan komt dat type nog niet via index.ts naar buiten.
    type FromBarrel = [
      import('./types/index.ts').Serie,
      import('./types/index.ts').SerieResult,
      import('./types/index.ts').PersonDetails
    ];
  });
});

describe('5d. getCreditNames', () => {
  const zendaya: PersonDetails = {
    biography: 'Zendaya is een Amerikaanse actrice.',
    combined_credits: {
      cast: [
        { ...duneJson, media_type: 'movie' },
        { ...strangerThingsJson, media_type: 'tv' },
        { ...duneJson, id: 1, media_type: 'movie', title: 'Challengers' }
      ]
    },
    name: 'Zendaya'
  };

  it('de eerste twee', () => {
    expect(getCreditNames(zendaya, 2)).toEqual(['Dune: Part Two', 'Stranger Things']);
  });

  it('alle drie', () => {
    expect(getCreditNames(zendaya, 10)).toEqual([
      'Dune: Part Two',
      'Stranger Things',
      'Challengers'
    ]);
  });

  it('alleen een PersonDetails', () => {
    // @ts-expect-error een film is geen PersonDetails
    const getNames = () => getCreditNames(duneJson, 2);
  });
});

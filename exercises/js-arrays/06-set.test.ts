import { describe, expect, it } from 'vitest';
import { countUnique, uniqueById, uniqueGenreIds } from './06-set.ts';
import { credits, movies } from './data.ts';

describe('6a. countUnique', () => {
  it('telt elk getal één keer', () => {
    expect(countUnique([1, 2, 2, 3, 3, 3])).toBe(3);
  });

  it('lege array is 0', () => {
    expect(countUnique([])).toBe(0);
  });
});

describe('6b. uniqueGenreIds', () => {
  it('geen dubbele, volgorde van eerste keer', () => {
    expect(uniqueGenreIds(movies)).toEqual([878, 12, 16, 10751, 18, 36, 35, 27, 14, 10402]);
  });
});

describe('6c. uniqueById', () => {
  it('houdt elk id één keer over', () => {
    expect(uniqueById(credits).map((credit) => credit.id)).toEqual([1, 2, 3]);
  });

  it('bewaart de eerste credit per id', () => {
    expect(uniqueById(credits).map((credit) => credit.character)).toEqual([
      'Paul Atreides',
      'Willy Wonka',
      'Laurie'
    ]);
  });

  it('verandert de originele array niet', () => {
    uniqueById(credits);
    expect(credits).toHaveLength(5);
  });
});

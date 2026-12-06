/* eslint-disable @typescript-eslint/no-unused-vars -- typetests maken variabelen die alleen TypeScript controleert */
import { describe, expect, expectTypeOf, it } from 'vitest';
import type { Movie } from './01-object-types.ts';
import type { Serie } from './03-combine.ts';
import { firstItem, getResults, uniqueById, type PaginatedResponse } from './04-generics.ts';
import { duneJson, oppenheimerJson, strangerThingsJson } from './data.ts';

const MOVIES: Movie[] = [duneJson, oppenheimerJson];

describe('4a. PaginatedResponse', () => {
  it('een pagina met films past', () => {
    const page: PaginatedResponse<Movie> = {
      page: 1,
      results: MOVIES,
      total_pages: 1,
      total_results: 2
    };
    expect(page.results).toHaveLength(2);
  });

  it('een pagina met series past ook', () => {
    const page: PaginatedResponse<Serie> = {
      page: 1,
      results: [strangerThingsJson],
      total_pages: 1,
      total_results: 1
    };
    expect(page.results[0].name).toBe('Stranger Things');
  });

  it('een serie hoort niet in een pagina met films', () => {
    const page = { page: 1, total_pages: 1, total_results: 1 };
    // @ts-expect-error results moet films bevatten
    const moviePage: PaginatedResponse<Movie> = { ...page, results: [strangerThingsJson] };
  });

  it('total_results mag niet ontbreken', () => {
    const page = { page: 1, results: MOVIES, total_pages: 1 };
    // @ts-expect-error total_results ontbreekt
    const moviePage: PaginatedResponse<Movie> = page;
  });
});

describe('4b. firstItem', () => {
  it('het eerste item', () => {
    expect(firstItem(MOVIES)).toBe(duneJson);
  });

  it('een lege lijst geeft undefined', () => {
    expect(firstItem([])).toBeUndefined();
  });

  it('houdt het type van de items', () => {
    expectTypeOf(firstItem(MOVIES)).toEqualTypeOf<Movie | undefined>();
    expectTypeOf(firstItem(['a', 'b'])).toEqualTypeOf<string | undefined>();
  });
});

describe('4c. getResults', () => {
  it('geeft de results terug', () => {
    const page = { page: 1, results: MOVIES, total_pages: 1, total_results: 2 };
    expect(getResults(page)).toEqual(MOVIES);
  });

  it('films erin, films eruit', () => {
    const page: PaginatedResponse<Movie> = {
      page: 1,
      results: MOVIES,
      total_pages: 1,
      total_results: 2
    };
    expectTypeOf(getResults(page)).toEqualTypeOf<Movie[]>();
  });

  it('alleen een PaginatedResponse', () => {
    // @ts-expect-error een losse array is geen PaginatedResponse
    const getMovies = () => getResults(MOVIES);
  });
});

describe('4d. uniqueById', () => {
  it('haalt dubbele items weg', () => {
    expect(uniqueById([duneJson, oppenheimerJson, duneJson])).toEqual([duneJson, oppenheimerJson]);
  });

  it('houdt het type van de items', () => {
    expectTypeOf(uniqueById(MOVIES)).toEqualTypeOf<Movie[]>();
  });

  it('werkt alleen voor items met een id', () => {
    // @ts-expect-error strings hebben geen id
    const getUnique = () => uniqueById(['a', 'b']);
  });
});

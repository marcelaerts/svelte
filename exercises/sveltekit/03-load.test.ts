import { describe, expect, it } from 'vitest';
import { buildApiUrl, load } from './03-load.ts';
import { searchResults } from './data.ts';
import { createTmdbFetch, firstFetchUrl } from './test-helpers.ts';

const ORIGIN = 'http://localhost:5173';

describe('3a. buildApiUrl', () => {
  it('zonder params: alleen language', () => {
    expect(buildApiUrl('/movie/popular')).toBe(
      'https://api.themoviedb.org/3/movie/popular?language=nl-NL'
    );
  });

  it('zet params ervoor, gecodeerd', () => {
    expect(buildApiUrl('/search/movie', { query: 'star wars' })).toBe(
      'https://api.themoviedb.org/3/search/movie?query=star+wars&language=nl-NL'
    );
  });

  it('werkt met meerdere params', () => {
    expect(buildApiUrl('/discover/movie', { with_genres: '878', page: '2' })).toBe(
      'https://api.themoviedb.org/3/discover/movie?with_genres=878&page=2&language=nl-NL'
    );
  });
});

describe('3b. load', () => {
  it('geen zoekterm: lege resultaten', async () => {
    const fetch = createTmdbFetch();
    expect(await load({ fetch, url: new URL(`${ORIGIN}/search`) })).toEqual({
      query: '',
      results: []
    });
  });

  it('geen zoekterm: fetch wordt niet aangeroepen', async () => {
    const fetch = createTmdbFetch();
    await load({ fetch, url: new URL(`${ORIGIN}/search?q=%20%20`) });
    expect(fetch).not.toHaveBeenCalled();
  });

  it('met zoekterm: roept fetch één keer aan met de juiste url', async () => {
    const fetch = createTmdbFetch();
    await load({ fetch, url: new URL(`${ORIGIN}/search?q=dune`) });
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(firstFetchUrl(fetch)).toBe(
      'https://api.themoviedb.org/3/search/movie?query=dune&language=nl-NL'
    );
  });

  it('met zoekterm: geeft de query en de resultaten terug', async () => {
    const fetch = createTmdbFetch();
    expect(await load({ fetch, url: new URL(`${ORIGIN}/search?q=%20dune%20`) })).toEqual({
      query: 'dune',
      results: searchResults.results
    });
  });
});

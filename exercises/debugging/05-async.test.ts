import { describe, expect, it } from 'vitest';
import { getMovie, getMovies, getTrending } from './05-async.ts';
import { movies } from './data.ts';

// Een nep-fetch: geeft films uit data.ts terug in plaats van echt naar TMDB te gaan.
const fakeFetch: typeof fetch = async (input) => {
  const url = String(input);

  if (url.endsWith('/trending/movie/week')) {
    return Response.json({ page: 1, results: movies.slice(0, 3) });
  }

  const id = Number(url.split('/').at(-1));
  const movie = movies.find((item) => item.id === id);
  if (!movie) {
    return Response.json(
      { status_code: 34, status_message: 'The resource you requested could not be found.' },
      { status: 404 }
    );
  }

  return Response.json(movie);
};

// Doet alsof er geen internet is.
const offlineFetch: typeof fetch = async () => {
  throw new TypeError('fetch failed');
};

// Doet alsof TMDB stuk is.
const brokenFetch: typeof fetch = async () => Response.json({}, { status: 500 });

describe('5a. getMovie', () => {
  it('bestaande film', async () => {
    const movie = await getMovie(fakeFetch, 101);
    expect(movie?.title).toBe('Dune: Part Two');
  });

  it('onbekende film geeft null', async () => {
    expect(await getMovie(fakeFetch, 999)).toBeNull();
  });
});

describe('5b. getMovies', () => {
  it('haalt alle films op, in volgorde', async () => {
    const result = await getMovies(fakeFetch, [103, 101, 106]);
    expect(result.map((movie) => movie.title)).toEqual(['Oppenheimer', 'Dune: Part Two', 'Wicked']);
  });
});

describe('5c. getTrending', () => {
  it('geeft de trending films', async () => {
    const result = await getTrending(fakeFetch);
    expect(result.map((movie) => movie.id)).toEqual([101, 102, 103]);
  });

  it('TMDB stuk: lege lijst', async () => {
    await expect(getTrending(brokenFetch)).resolves.toEqual([]);
  });

  it('geen internet: lege lijst', async () => {
    await expect(getTrending(offlineFetch)).resolves.toEqual([]);
  });
});

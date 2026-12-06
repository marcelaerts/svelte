import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { loadHome, loadHomeOneByOne, type HomeData } from './05-parallel.ts';
import { popularMovies, topRatedMovies, trendingMovies } from './data.ts';
import { createTmdbFetch } from './test-helpers.ts';

// Elke nep-fetch in deze stap duurt 100 ms, net als een (snelle) echte API.
const FETCH_DURATION = 100;

const EXPECTED: HomeData = {
  popular: popularMovies.results,
  topRated: topRatedMovies.results,
  trending: trendingMovies.results
};

const EXPECTED_URLS = [
  'https://api.themoviedb.org/3/movie/popular?language=nl-NL',
  'https://api.themoviedb.org/3/movie/top_rated?language=nl-NL',
  'https://api.themoviedb.org/3/trending/movie/week?language=nl-NL'
];

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('5a. loadHomeOneByOne', () => {
  it('haalt de drie lijsten op', async () => {
    const fetch = createTmdbFetch(FETCH_DURATION);
    const promise = loadHomeOneByOne({ fetch });
    await vi.advanceTimersByTimeAsync(FETCH_DURATION * 3);
    expect(await promise).toEqual(EXPECTED);
    expect(fetch.mock.calls.map(([url]) => String(url)).toSorted()).toEqual(EXPECTED_URLS);
  });

  it('één voor één: na 100 ms is pas de eerste fetch gestart', async () => {
    const fetch = createTmdbFetch(FETCH_DURATION);
    let result: HomeData | undefined;
    loadHomeOneByOne({ fetch }).then((data) => {
      result = data;
    });

    await vi.advanceTimersByTimeAsync(FETCH_DURATION - 1);
    expect(fetch).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(FETCH_DURATION * 2);
    expect(result).toBeUndefined();

    await vi.advanceTimersByTimeAsync(1);
    expect(result).toEqual(EXPECTED);
  });
});

describe('5b. loadHome', () => {
  it('haalt de drie lijsten op', async () => {
    const fetch = createTmdbFetch(FETCH_DURATION);
    const promise = loadHome({ fetch });
    await vi.advanceTimersByTimeAsync(FETCH_DURATION);
    expect(await promise).toEqual(EXPECTED);
    expect(fetch.mock.calls.map(([url]) => String(url)).toSorted()).toEqual(EXPECTED_URLS);
  });

  it('tegelijk: alle drie de fetches starten meteen', async () => {
    const fetch = createTmdbFetch(FETCH_DURATION);
    loadHome({ fetch });
    await vi.advanceTimersByTimeAsync(0);
    expect(fetch).toHaveBeenCalledTimes(3);
  });

  it('tegelijk: na 100 ms is alles al binnen', async () => {
    const fetch = createTmdbFetch(FETCH_DURATION);
    let result: HomeData | undefined;
    loadHome({ fetch }).then((data) => {
      result = data;
    });

    await vi.advanceTimersByTimeAsync(FETCH_DURATION);
    expect(result).toEqual(EXPECTED);
  });
});

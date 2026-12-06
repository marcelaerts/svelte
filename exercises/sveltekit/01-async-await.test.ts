import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchJson, fetchTitles, wait } from './01-async-await.ts';
import { BASE_URL, popularMovies } from './data.ts';
import { createFakeFetch, createTmdbFetch, firstFetchUrl, jsonResponse } from './test-helpers.ts';

const POPULAR_URL = `${BASE_URL}/movie/popular`;

describe('1a. wait', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('is na 1000 ms klaar, niet eerder', async () => {
    let isDone = false;
    wait(1000).then(() => {
      isDone = true;
    });

    await vi.advanceTimersByTimeAsync(999);
    expect(isDone).toBe(false);

    await vi.advanceTimersByTimeAsync(1);
    expect(isDone).toBe(true);
  });
});

describe('1b. fetchJson', () => {
  it('roept fetch aan met de url', async () => {
    const fetchFn = createTmdbFetch();
    await fetchJson(fetchFn, POPULAR_URL);
    expect(fetchFn).toHaveBeenCalledTimes(1);
    expect(firstFetchUrl(fetchFn)).toBe(POPULAR_URL);
  });

  it('geeft de JSON uit de response terug', async () => {
    expect(await fetchJson(createTmdbFetch(), POPULAR_URL)).toEqual(popularMovies);
  });

  it('gooit een fout bij status 404', async () => {
    const fetchFn = createFakeFetch(() => jsonResponse({ status_message: 'Not found' }, 404));
    await expect(fetchJson(fetchFn, POPULAR_URL)).rejects.toThrow('Ophalen mislukt (404)');
  });

  it('gooit een fout bij status 500', async () => {
    const fetchFn = createFakeFetch(() => jsonResponse({ status_message: 'Oeps' }, 500));
    await expect(fetchJson(fetchFn, POPULAR_URL)).rejects.toThrow('Ophalen mislukt (500)');
  });
});

describe('1c. fetchTitles', () => {
  it('geeft alleen de titels terug', async () => {
    expect(await fetchTitles(createTmdbFetch(), POPULAR_URL)).toEqual([
      'Dune: Part Two',
      'Inside Out 2'
    ]);
  });

  it('geeft de fout van fetchJson door', async () => {
    const fetchFn = createFakeFetch(() => jsonResponse({}, 404));
    await expect(fetchTitles(fetchFn, POPULAR_URL)).rejects.toThrow('Ophalen mislukt (404)');
  });
});

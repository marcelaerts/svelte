// Hulpjes voor de tests. Je hoeft hier niets aan te veranderen.
// Wel leuk om te lezen: zo maak je een nep-`fetch` die zonder internet werkt.

import { vi } from 'vitest';
import { dune, popularMovies, searchResults, topRatedMovies, trendingMovies } from './data.ts';

// Wat de nep-TMDB teruggeeft per endpoint.
const TMDB_ROUTES: Record<string, unknown> = {
  '/movie/693134': dune,
  '/movie/popular': popularMovies,
  '/movie/top_rated': topRatedMovies,
  '/search/movie': searchResults,
  '/trending/movie/week': trendingMovies
};

// Een echte `Response`, net als wat `fetch` teruggeeft.
export const jsonResponse = (data: unknown, status = 200): Response =>
  new Response(JSON.stringify(data), {
    headers: { 'content-type': 'application/json' },
    status
  });

// Een nep-`fetch`: `handler` krijgt de url als string en bepaalt welke Response terugkomt.
// Met `vi.fn` kan de test daarna controleren hoe vaak en met welke url hij is aangeroepen.
export const createFakeFetch = (handler: (url: string) => Response, delayMs = 0) =>
  vi.fn(async (input: RequestInfo | URL): Promise<Response> => {
    if (delayMs > 0) await new Promise((resolve) => setTimeout(resolve, delayMs));
    return handler(String(input));
  });

// Een nep-TMDB: kent de endpoints uit TMDB_ROUTES, de rest wordt een 404.
export const createTmdbFetch = (delayMs = 0) =>
  createFakeFetch((url) => {
    const endpoint = new URL(url).pathname.replace('/3', '');
    const data = TMDB_ROUTES[endpoint];
    if (!data) return jsonResponse({ status_message: 'Not found' }, 404);
    return jsonResponse(data);
  }, delayMs);

// De url waarmee fetch de eerste keer is aangeroepen, als string.
export const firstFetchUrl = (fetchFn: ReturnType<typeof createFakeFetch>): string =>
  String(fetchFn.mock.calls[0]?.[0]);

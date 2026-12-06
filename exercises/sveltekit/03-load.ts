import { BASE_URL, type Movie } from './data.ts';

// Het deel van SvelteKit's load-event dat we hier nodig hebben.
export type SearchLoadEvent = { fetch: typeof fetch; url: URL };

export type SearchPageData = { query: string; results: Movie[] };

// 3a. Bouwt de volledige TMDB-url: BASE_URL + endpoint, met elke param als zoekparameter
// en daarna altijd `language=nl-NL`. Net als `tmdbApi` in src/lib/server/tmdb.ts.
export const buildApiUrl = (endpoint: string, params: Record<string, string> = {}): string => {
  throw new Error('Nog niet gemaakt');
};

// 3b. De load-functie van een zoekpagina.
// Geen zoekterm? Geef { query: '', results: [] } terug zónder fetch aan te roepen.
// Wel een zoekterm? Haal `/search/movie` op met de zoekterm als `query` en geef { query, results } terug.
// Gebruik de `fetch` uit het event, en hergebruik wat je in stap 1, 2 en 3a hebt gemaakt.
export const load = (event: SearchLoadEvent): Promise<SearchPageData> => {
  throw new Error('Nog niet gemaakt');
};

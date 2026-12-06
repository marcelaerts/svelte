import type { Movie, PaginatedResponse } from './data.ts';

// 1a. Geeft een Promise terug die na `ms` milliseconden klaar is. Gebruik setTimeout.
export const wait = (ms: number): Promise<void> => {
  throw new Error('Nog niet gemaakt');
};

// 1b. Haalt `url` op met `fetchFn` en geeft de JSON uit de response terug.
// Is de response niet ok? Gooi dan een Error met de tekst `Ophalen mislukt (404)` (met de echte status).
export const fetchJson = <T>(fetchFn: typeof fetch, url: string): Promise<T> => {
  throw new Error('Nog niet gemaakt');
};

// 1c. Haalt een lijst films op (een PaginatedResponse<Movie>) en geeft alleen de titels terug.
// Gebruik je fetchJson uit 1b.
export const fetchTitles = (fetchFn: typeof fetch, url: string): Promise<string[]> => {
  throw new Error('Nog niet gemaakt');
};

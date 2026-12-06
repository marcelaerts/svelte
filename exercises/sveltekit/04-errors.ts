import { error, isHttpError } from '@sveltejs/kit';
import type { Movie } from './data.ts';

export type MovieLoadEvent = { fetch: typeof fetch; params: { id: string } };

// 4a. De load-functie van /movie/[id]. Haal `/movie/{id}` op (met buildApiUrl uit stap 3).
// - De API geeft 404? Gooi error(404, 'Film niet gevonden').
// - Een andere fout? Gooi error(500, 'Het ophalen van de film is mislukt').
// - Gelukt? Geef { movie } terug.
export const loadMovie = (event: MovieLoadEvent): Promise<{ movie: Movie }> => {
  throw new Error('Nog niet gemaakt');
};

// 4b. Welke status hoort bij deze fout? Komt hij van error(...)? Dan zijn status.
// Elke andere fout (een gewone Error, of iets heel anders) is 500.
export const getErrorStatus = (thrown: unknown): number => {
  throw new Error('Nog niet gemaakt');
};

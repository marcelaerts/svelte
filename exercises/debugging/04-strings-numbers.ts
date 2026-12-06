import type { Movie } from './data.ts';

// 4a. Je eigen cijfers voor films komen als strings uit localStorage, bijv. ['7', '10', '9'].
// Geef het hoogste cijfer terug als getal. Lege lijst: 0.
export const getTopRating = (savedRatings: string[]): number => {
  const sorted = savedRatings.map(Number).toSorted((a, b) => a - b);
  return sorted.at(-1) ?? 0;
};

// 4b. `page` komt uit de URL (`/search?page=2`). Geef de URL van de volgende pagina terug.
export const getNextPageUrl = (page: string): string => `/search?page=${Number(page) + 1}`;

// 4c. Zoek een film op id. Het id komt soms als getal uit je eigen code,
// en soms als string uit de URL (`params.id`).
export const findById = (movies: Movie[], id: string | number): Movie | undefined =>
  movies.find((movie) => movie.id === Number(id));

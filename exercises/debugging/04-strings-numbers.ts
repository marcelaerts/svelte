import type { Movie } from './data.ts';

// 4a. Je eigen cijfers voor films komen als strings uit localStorage, bijv. ['7', '10', '9'].
// Geef het hoogste cijfer terug als getal. Lege lijst: 0.
// Was:
// export const getTopRating = (savedRatings: string[]): number => {
//   const sorted = savedRatings.toSorted();
//   return Number(sorted.at(-1) ?? 0);
// };
// Les: zonder vergelijking sorteert toSorted als tekst, dan komt '10' voor '7'. Eerst omzetten naar getallen.
export const getTopRating = (savedRatings: string[]): number => {
  const sorted = savedRatings.map(Number).toSorted((a, b) => a - b);
  return sorted.at(-1) ?? 0;
};

// 4b. `page` komt uit de URL (`/search?page=2`). Geef de URL van de volgende pagina terug.
// Was:
// export const getNextPageUrl = (page: string): string => `/search?page=${page + 1}`;
// Les: '2' + 1 plakt tekst aan elkaar tot '21'; eerst Number(page).
export const getNextPageUrl = (page: string): string => `/search?page=${Number(page) + 1}`;

// 4c. Zoek een film op id. Het id komt soms als getal uit je eigen code,
// en soms als string uit de URL (`params.id`).
// Was:
// export const findById = (movies: Movie[], id: string | number): Movie | undefined =>
//   movies.find((movie) => movie.id === id);
// Les: === vergelijkt ook het type; 103 === '103' is false.
export const findById = (movies: Movie[], id: string | number): Movie | undefined =>
  movies.find((movie) => movie.id === Number(id));

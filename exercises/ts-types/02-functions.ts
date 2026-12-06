import type { Movie } from './01-object-types.ts';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/';

// 2a. 'Dune: Part Two (2024)'. Vervang beide keren unknown door het juiste type.
export const formatTitle = (movie: unknown): unknown => {
  throw new Error('Nog niet gemaakt');
};

// 2b. De posterformaten die TMDB kent: 'w185', 'w500' en 'original'. Een literal union.
export type ImageSize = unknown;

// 2c. De volledige url van een plaatje (IMAGE_BASE_URL + size + path), of null als path null is.
//     size mag je weglaten: dan is het 'w500'. Vervang alle drie de keren unknown.
export const imageUrl = (path: unknown, size: unknown): unknown => {
  throw new Error('Nog niet gemaakt');
};

// 2d. Het type van een functie die één Movie krijgt en een string teruggeeft.
export type MovieFormatter = unknown;

// 2e. Pas `format` toe op elke film.
export const formatAll = (movies: Movie[], format: MovieFormatter): string[] => {
  throw new Error('Nog niet gemaakt');
};

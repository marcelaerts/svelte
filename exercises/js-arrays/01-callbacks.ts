import type { Movie } from './data.ts';

// 1a. Geeft true als de film een score van 7.5 of hoger heeft.
export const isHighlyRated = (movie: Movie): boolean => {
  throw new Error('Nog niet gemaakt');
};

// 1b. Roept `format` aan met de titel van de film en geeft terug wat `format` teruggeeft.
export const formatTitle = (movie: Movie, format: (title: string) => string): string => {
  throw new Error('Nog niet gemaakt');
};

// 1c. Je eigen mini-filter: loop met for...of door de films en houd alleen
// de films over waarvoor `test(movie)` true teruggeeft. (Nog géén .filter gebruiken!)
export const keepMovies = (movies: Movie[], test: (movie: Movie) => boolean): Movie[] => {
  throw new Error('Nog niet gemaakt');
};

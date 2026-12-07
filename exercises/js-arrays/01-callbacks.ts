import type { Movie } from './data.ts';

// 1a. Geeft true als de film een score van 7.5 of hoger heeft.
export const isHighlyRated = (movie: Movie): boolean => movie.vote_average >= 7.5;

// 1b. Roept `format` aan met de titel van de film en geeft terug wat `format` teruggeeft.
export const formatTitle = (movie: Movie, format: (title: string) => string): string =>
  format(movie.title);

// 1c. Je eigen mini-filter: loop met for...of door de films en houd alleen
// de films over waarvoor `test(movie)` true teruggeeft. (Nog géén .filter gebruiken!)
export const keepMovies = (movies: Movie[], test: (movie: Movie) => boolean): Movie[] => {
  const newMovies: Movie[] = [];
  for (const movie of movies) {
    if (test(movie)) newMovies.push(movie);
  }
  return newMovies;
};

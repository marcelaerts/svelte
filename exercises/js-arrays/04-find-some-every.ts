import type { Movie } from './data.ts';

// 4a. De film met dit id, of undefined als hij niet bestaat.
export const findById = (movies: Movie[], id: number): Movie | undefined =>
  movies.find((movie) => movie.id === id);

// 4b. Heeft minstens één film dit genre?
export const hasGenre = (movies: Movie[], genreId: number): boolean =>
  movies.some((movie) => movie.genre_ids.includes(genreId));

// 4c. Hebben álle films een poster?
export const allHavePoster = (movies: Movie[]): boolean =>
  movies.every((movie) => movie.poster_path !== null);

// 4d. Staat deze film al in de lijst? (Denk aan myList.has in je app.)
export const isInList = (list: Movie[], movie: Movie): boolean =>
  list.some((item) => item.id === movie.id);

import type { Movie } from './data.ts';

// 5a. Hoogste score eerst. De originele array mag NIET veranderen.
export const sortByRating = (movies: Movie[]): Movie[] =>
  movies.toSorted((a, b) => b.vote_average - a.vote_average);

// 5b. Op titel, A tot Z.
export const sortByTitle = (movies: Movie[]): Movie[] =>
  movies.toSorted((a, b) => a.title.localeCompare(b.title));

// 5c. Nieuwste release_date eerst.
export const sortByNewest = (movies: Movie[]): Movie[] =>
  movies.toSorted((a, b) => b.release_date.localeCompare(a.release_date));

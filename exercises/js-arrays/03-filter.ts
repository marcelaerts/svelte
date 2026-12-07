import type { Movie } from './data.ts';

// 3a. Films met een score van minimaal `minScore`.
export const getHighlyRated = (movies: Movie[], minScore: number): Movie[] =>
  movies.filter((movie) => movie.vote_average >= minScore);

// 3b. Alleen films die een poster hebben.
export const withPoster = (movies: Movie[]): Movie[] =>
  movies.filter((movie) => movie.poster_path !== null);

// 3c. Films die `genreId` in hun genre_ids hebben.
export const byGenre = (movies: Movie[], genreId: number): Movie[] =>
  movies.filter((movie) => movie.genre_ids.includes(genreId));

// 3d. Alle films BEHALVE die met een id uit `ids`.
export const excludeIds = (movies: Movie[], ids: number[]): Movie[] =>
  movies.filter((movie) => !ids.includes(movie.id));

import type { Movie } from './data.ts';

// 3a. Films met een score van minimaal `minScore`.
export const getHighlyRated = (movies: Movie[], minScore: number): Movie[] => {
  throw new Error('Nog niet gemaakt');
};

// 3b. Alleen films die een poster hebben.
export const withPoster = (movies: Movie[]): Movie[] => {
  throw new Error('Nog niet gemaakt');
};

// 3c. Films die `genreId` in hun genre_ids hebben.
export const byGenre = (movies: Movie[], genreId: number): Movie[] => {
  throw new Error('Nog niet gemaakt');
};

// 3d. Alle films BEHALVE die met een id uit `ids`.
export const excludeIds = (movies: Movie[], ids: number[]): Movie[] => {
  throw new Error('Nog niet gemaakt');
};

import type { Movie } from './data.ts';

// 4a. De film met dit id, of undefined als hij niet bestaat.
export const findById = (movies: Movie[], id: number): Movie | undefined => {
  throw new Error('Nog niet gemaakt');
};

// 4b. Heeft minstens één film dit genre?
export const hasGenre = (movies: Movie[], genreId: number): boolean => {
  throw new Error('Nog niet gemaakt');
};

// 4c. Hebben álle films een poster?
export const allHavePoster = (movies: Movie[]): boolean => {
  throw new Error('Nog niet gemaakt');
};

// 4d. Staat deze film al in de lijst? (Denk aan myList.has in je app.)
export const isInList = (list: Movie[], movie: Movie): boolean => {
  throw new Error('Nog niet gemaakt');
};

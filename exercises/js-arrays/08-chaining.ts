import type { Movie } from './data.ts';

export type GenreRow = {
  id: number;
  items: Movie[];
  title: string;
};

// 8a. De titels van de `count` best beoordeelde films die een poster hebben.
// Koppel methodes aan elkaar; de originele array mag niet veranderen.
export const getTopTitles = (movies: Movie[], count: number): string[] => {
  throw new Error('Nog niet gemaakt');
};

// 8b. Een rij voor de homepage: films van dit genre, hoogste score eerst.
export const toGenreRow = (movies: Movie[], genreId: number, title: string): GenreRow => {
  throw new Error('Nog niet gemaakt');
};

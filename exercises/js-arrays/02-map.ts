import type { Movie } from './data.ts';

export type MovieCard = {
  id: number;
  title: string;
  year: number;
};

// 2a. Een array met alleen de titels.
export const getTitles = (movies: Movie[]): string[] => {
  throw new Error('Nog niet gemaakt');
};

// 2b. Zet elke film om naar een MovieCard. `year` is een getal, gehaald uit release_date.
export const toMovieCards = (movies: Movie[]): MovieCard[] => {
  throw new Error('Nog niet gemaakt');
};

// 2c. Een volledige poster-URL per film: 'https://image.tmdb.org/t/p/w500' + poster_path,
// of '/placeholder.svg' als poster_path null is.
export const getPosterUrls = (movies: Movie[]): string[] => {
  throw new Error('Nog niet gemaakt');
};

import type { Credit, Movie } from './data.ts';

// 6a. Hoeveel verschillende getallen zitten er in de array?
export const countUnique = (numbers: number[]): number => new Set(numbers).size;

// 6b. Alle genre-ids van alle films, zonder dubbele, in de volgorde waarin ze voor het eerst voorkomen.
export const uniqueGenreIds = (movies: Movie[]): number[] => {
  const genreIds = new Set<number>();
  movies.forEach((movie) => {
    movie.genre_ids.forEach((genreId) => genreIds.add(genreId));
  });
  return [...genreIds];
};

// 6c. Elke film maar één keer; de eerste credit van een id blijft staan. (Dit is je stap 36!)
export const uniqueById = (credits: Credit[]): Credit[] => {
  const seenIds = new Set<number>();
  return credits.filter((credit) => {
    if (seenIds.has(credit.id)) return false;
    seenIds.add(credit.id);
    return true;
  });
};

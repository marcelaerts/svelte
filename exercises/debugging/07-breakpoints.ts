import type { Credit, Movie } from './data.ts';

// 7a. Elke film maar één keer; de eerste credit van een id blijft staan.
export const uniqueById = (credits: Credit[]): Credit[] => {
  const seen = new Set<number>();

  return credits.filter((credit) => {
    if (seen.has(credit.id)) return false;
    seen.add(credit.id);
    return true;
  });
};

// 7b. Eén pagina uit een lange lijst. Pagina's beginnen bij 1, net als bij TMDB.
export const getPage = (movies: Movie[], page: number, pageSize: number): Movie[] => {
  const start = (page - 1) * pageSize;
  return movies.slice(start, start + pageSize);
};

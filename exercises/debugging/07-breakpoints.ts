import type { Credit, Movie } from './data.ts';

// 7a. Elke film maar één keer; de eerste credit van een id blijft staan.
// Was:
// export const uniqueById = (credits: Credit[]): Credit[] => {
//   const seen = new Set<number>();
//
//   return credits.filter((credit) => {
//     seen.add(credit.id);
//     return !seen.has(credit.id);
//   });
// };
// Les: eerst toevoegen en dan vragen 'staat hij erin?' geeft altijd ja. Eerst kijken, dan toevoegen.
export const uniqueById = (credits: Credit[]): Credit[] => {
  const seen = new Set<number>();

  return credits.filter((credit) => {
    if (seen.has(credit.id)) return false;
    seen.add(credit.id);
    return true;
  });
};

// 7b. Eén pagina uit een lange lijst. Pagina's beginnen bij 1, net als bij TMDB.
// Was:
// export const getPage = (movies: Movie[], page: number, pageSize: number): Movie[] => {
//   const start = page * pageSize;
//   return movies.slice(start, start + pageSize);
// };
// Les: pagina's beginnen bij 1, indexen bij 0; daarom (page - 1).
export const getPage = (movies: Movie[], page: number, pageSize: number): Movie[] => {
  const start = (page - 1) * pageSize;
  return movies.slice(start, start + pageSize);
};

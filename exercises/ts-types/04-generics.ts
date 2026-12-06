// 4a. Elke lijst van TMDB heeft dezelfde vorm: page, results, total_pages en total_results (allemaal getallen,
//     behalve results). Alleen wát er in results zit verschilt: films, series, personen...
//     Maak er een generiek type van met een typeparameter T voor de items in results.
export type PaginatedResponse = unknown;

// 4b. Het eerste item, of undefined bij een lege lijst.
//     Maak de functie generiek, zodat je bij een Movie[] ook een Movie terugkrijgt (en geen unknown).
export const firstItem = (items: unknown[]): unknown => {
  throw new Error('Nog niet gemaakt');
};

// 4c. De results uit een PaginatedResponse. Ook generiek.
export const getResults = (response: unknown): unknown => {
  throw new Error('Nog niet gemaakt');
};

// 4d. Haal dubbele items weg (zelfde id). Het eerste item met een id blijft staan.
//     Generiek, maar alleen voor items die een id (getal) hebben.
export const uniqueById = (items: unknown[]): unknown[] => {
  throw new Error('Nog niet gemaakt');
};

import type { Movie } from './data.ts';

// 2a. Films die het genre `genreId` in hun genre_ids hebben.
// Was:
// export const getMoviesWithGenre = (movies: Movie[], genreId: number): Movie[] =>
//   movies.filter((movie) => {
//     movie.genre_ids.forEach((id) => {
//       if (id === genreId) return true;
//     });
//   });
// Les: die return hoort bij de forEach-callback; de filter-callback gaf niets terug, dus [] als resultaat.
export const getMoviesWithGenre = (movies: Movie[], genreId: number): Movie[] =>
  movies.filter((movie) => movie.genre_ids.includes(genreId));

// 2b. Totale speelduur van alle films samen, in minuten.
// Was:
// export const getTotalRuntime = (movies: Movie[]): number => {
//   let total = 0;
//   for (const movie of movies) {
//     total = movie.runtime;
//   }
//   return total;
// };
// Les: `=` overschrijft elke ronde; `+=` telt op.
export const getTotalRuntime = (movies: Movie[]): number => {
  let total = 0;
  for (const movie of movies) {
    total += movie.runtime;
  }
  return total;
};

// 2c. Zoeken op titel. Hoofdletters en spaties aan het begin of eind maken niet uit.
// Een lege zoekterm geeft alle films terug.
// Was:
// export const searchMovies = (movies: Movie[], query: string): Movie[] => {
//   const search = query.trim().toLowerCase();
//   if (search === '') return movies;
//
//   return movies.filter((movie) => movie.title.toLowerCase().includes(query));
// };
// Les: `query` was niet getrimd en niet lowercase; `search` wel.
export const searchMovies = (movies: Movie[], query: string): Movie[] => {
  const search = query.trim().toLowerCase();
  if (search === '') return movies;

  return movies.filter((movie) => movie.title.toLowerCase().includes(search));
};

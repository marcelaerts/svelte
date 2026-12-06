import type { Movie } from './data.ts';

// 2a. Films die het genre `genreId` in hun genre_ids hebben.
export const getMoviesWithGenre = (movies: Movie[], genreId: number): Movie[] =>
  movies.filter((movie) => {
    movie.genre_ids.forEach((id) => {
      if (id === genreId) return true;
    });
  });

// 2b. Totale speelduur van alle films samen, in minuten.
export const getTotalRuntime = (movies: Movie[]): number => {
  let total = 0;
  for (const movie of movies) {
    total = movie.runtime;
  }
  return total;
};

// 2c. Zoeken op titel. Hoofdletters en spaties aan het begin of eind maken niet uit.
// Een lege zoekterm geeft alle films terug.
export const searchMovies = (movies: Movie[], query: string): Movie[] => {
  const search = query.trim().toLowerCase();
  if (search === '') return movies;

  return movies.filter((movie) => movie.title.toLowerCase().includes(query));
};

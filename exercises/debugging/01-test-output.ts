import type { Movie } from './data.ts';

// 1a. Films met een score van `minScore` of hoger.
// Was:
// export const getHighlyRated = (movies: Movie[], minScore: number): Movie[] =>
//   movies.filter((movie) => movie.vote_average > minScore);
// Les: `>` laat een film met precies minScore weg; "of hoger" is `>=`.
export const getHighlyRated = (movies: Movie[], minScore: number): Movie[] =>
  movies.filter((movie) => movie.vote_average >= minScore);

// 1b. De gemiddelde score (vote_average) van de films.
// Was:
// export const getAverageScore = (movies: Movie[]): number => {
//   const total = movies.reduce((sum, movie) => sum + movie.vote_count, 0);
//   return total / movies.length;
// };
// Les: verkeerd veld opgeteld (aantal stemmen i.p.v. score). Received lag ver van Expected af.
export const getAverageScore = (movies: Movie[]): number => {
  const total = movies.reduce((sum, movie) => sum + movie.vote_average, 0);
  return total / movies.length;
};

// 1c. Speelduur als tekst: 166 minuten wordt '2u 46m'.
// Was:
// export const formatRuntime = (minutes: number): string => {
//   const hours = Math.round(minutes / 60);
//   const rest = minutes % 60;
//   return `${hours}u ${rest}m`;
// };
// Les: round rondt 2,77 af naar 3; voor hele uren rond je altijd naar beneden met floor.
export const formatRuntime = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return `${hours}u ${rest}m`;
};

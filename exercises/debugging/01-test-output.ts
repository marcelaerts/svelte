import type { Movie } from './data.ts';

// 1a. Films met een score van `minScore` of hoger.
export const getHighlyRated = (movies: Movie[], minScore: number): Movie[] =>
  movies.filter((movie) => movie.vote_average >= minScore);

// 1b. De gemiddelde score (vote_average) van de films.
export const getAverageScore = (movies: Movie[]): number => {
  const total = movies.reduce((sum, movie) => sum + movie.vote_average, 0);
  return total / movies.length;
};

// 1c. Speelduur als tekst: 166 minuten wordt '2u 46m'.
export const formatRuntime = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return `${hours}u ${rest}m`;
};

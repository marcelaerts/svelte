import type { Movie } from './data.ts';

// 3a. Hoogste score eerst. De lijst die je binnenkrijgt mag NIET veranderen.
export const sortByRating = (movies: Movie[]): Movie[] =>
  movies.sort((a, b) => b.vote_average - a.vote_average);

// 3b. Zet een film achteraan in je lijst. Staat hij er al in, dan blijft de lijst hetzelfde.
// De lijst die je binnenkrijgt mag NIET veranderen.
export const addToList = (list: Movie[], movie: Movie): Movie[] => {
  if (list.some((item) => item.id === movie.id)) return list;

  list.push(movie);
  return list;
};

// 3c. De films komen binnen van oud naar nieuw; geef ze terug van nieuw naar oud.
// De lijst die je binnenkrijgt mag NIET veranderen.
export const getNewestFirst = (movies: Movie[]): Movie[] => movies.reverse();

import type { Movie } from './data.ts';

// 3a. Hoogste score eerst. De lijst die je binnenkrijgt mag NIET veranderen.
// Was:
// export const sortByRating = (movies: Movie[]): Movie[] =>
//   movies.sort((a, b) => b.vote_average - a.vote_average);
// Les: sort verandert de originele array; toSorted maakt een kopie.
export const sortByRating = (movies: Movie[]): Movie[] =>
  movies.toSorted((a, b) => b.vote_average - a.vote_average);

// 3b. Zet een film achteraan in je lijst. Staat hij er al in, dan blijft de lijst hetzelfde.
// De lijst die je binnenkrijgt mag NIET veranderen.
// Was:
// export const addToList = (list: Movie[], movie: Movie): Movie[] => {
//   if (list.some((item) => item.id === movie.id)) return list;
//
//   list.push(movie);
//   return list;
// };
// Les: push verandert de originele lijst; spread maakt een nieuwe array.
export const addToList = (list: Movie[], movie: Movie): Movie[] => {
  if (list.some((item) => item.id === movie.id)) return list;

  return [...list, movie];
};

// 3c. De films komen binnen van oud naar nieuw; geef ze terug van nieuw naar oud.
// De lijst die je binnenkrijgt mag NIET veranderen.
// Was:
// export const getNewestFirst = (movies: Movie[]): Movie[] => movies.reverse();
// Les: reverse verandert de originele array; toReversed maakt een kopie.
export const getNewestFirst = (movies: Movie[]): Movie[] => movies.toReversed();

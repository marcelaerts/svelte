import type { Movie } from './data.ts';

export type MovieResult = Movie & {
  media_type: 'movie';
};

// 7a. 'Titel (score)'. Haal title en vote_average met destructuring uit de parameter.
export const getSummary = (movie: Movie): string => {
  throw new Error('Nog niet gemaakt');
};

// 7b. Een NIEUW object: alles van de film plus media_type: 'movie'.
export const withMediaType = (movie: Movie): MovieResult => {
  throw new Error('Nog niet gemaakt');
};

// 7c. Een NIEUWE lijst met de film achteraan, tenzij hij er al in staat (zelfde id).
// Tip: je hebt isInList uit stap 4 al gemaakt.
export const addToList = (list: Movie[], movie: Movie): Movie[] => {
  throw new Error('Nog niet gemaakt');
};

// 7d. Splits in de eerste film en de rest. Gebruik array-destructuring met rest.
export const firstAndRest = (movies: Movie[]): { first: Movie | undefined; rest: Movie[] } => {
  throw new Error('Nog niet gemaakt');
};

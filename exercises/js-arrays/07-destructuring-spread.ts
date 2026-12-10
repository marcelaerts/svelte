import { isInList } from './04-find-some-every.ts';
import type { Movie } from './data.ts';

export type MovieResult = Movie & {
  media_type: 'movie';
};

// 7a. 'Titel (score)'. Haal title en vote_average met destructuring uit de parameter.
export const getSummary = ({ title, vote_average }: Movie): string => `${title} (${vote_average})`;

// 7b. Een NIEUW object: alles van de film plus media_type: 'movie'.
export const withMediaType = (movie: Movie): MovieResult => ({ ...movie, media_type: 'movie' });

// 7c. Een NIEUWE lijst met de film achteraan, tenzij hij er al in staat (zelfde id).
// Tip: je hebt isInList uit stap 4 al gemaakt.
export const addToList = (list: Movie[], movie: Movie): Movie[] => {
  if (isInList(list, movie)) return list;
  return [...list, movie];
};

// 7d. Geef een object terug met twee velden:
//   first: de eerste film uit de lijst (undefined als de lijst leeg is)
//   rest:  een lijst met alle films ná de eerste
// Voorbeeld: [A, B, C] → { first: A, rest: [B, C] }
//            []        → { first: undefined, rest: [] }
// Haal first en rest in één regel uit de array: zet [ ] aan de linkerkant van de =,
// en gebruik ... daarin om "alles wat overblijft" op te vangen.
export const firstAndRest = (movies: Movie[]): { first: Movie | undefined; rest: Movie[] } => {
  const [first, ...rest] = movies;
  return { first, rest };
};

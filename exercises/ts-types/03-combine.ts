import type { Movie } from './01-object-types.ts';

// Serie en Person zijn al af. Bekijk ze: je hebt ze hieronder nodig.
export type Serie = {
  first_air_date: string;
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  vote_average: number;
};

export type Person = {
  id: number;
  known_for_department: string;
  name: string;
  profile_path: string | null;
};

// 3a. Een film in de zoekresultaten: alles van Movie, plus media_type 'movie'. Gebruik &.
export type MovieResult = unknown;

// 3b. Hetzelfde voor een serie. Let op: TMDB gebruikt hier 'tv', niet 'serie'.
export type SerieResult = unknown;

// 3c. En voor een persoon: media_type 'person'.
export type PersonResult = unknown;

// 3d. Eén zoekresultaat is een film, een serie óf een persoon.
export type SearchResult = unknown;

// 3e. De naam om te tonen: title bij een film, name bij een serie of persoon.
export const getDisplayName = (result: SearchResult): string => {
  throw new Error('Nog niet gemaakt');
};

// 3f. true voor films en series, false voor personen.
//     Maak eerst de runtime-test groen. Pas daarna het return-type aan, zodat TypeScript
//     na .filter(isMedia) weet dat er geen personen meer in de lijst zitten.
export const isMedia = (result: SearchResult): boolean => {
  throw new Error('Nog niet gemaakt');
};

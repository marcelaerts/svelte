import type { Movie } from './types/index.ts';

// 6a. De props van een filmkaartje: alleen id, title en poster_path uit Movie.
//     Typ de velden niet opnieuw, maar maak het type van Movie. Verandert Movie, dan verandert dit mee.
export type MovieCardProps = unknown;

// 6b. Alles van Movie, behalve overview.
export type MoviePreview = unknown;

// 6c. Een wijziging op een film: elk veld van Movie mag, maar geen enkel veld is verplicht.
export type MovieUpdate = unknown;

// 6d. Een NIEUWE film: de oude film met de velden uit `update` eroverheen.
export const applyUpdate = (movie: Movie, update: MovieUpdate): Movie => {
  throw new Error('Nog niet gemaakt');
};

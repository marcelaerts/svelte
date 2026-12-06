// Vereenvoudigde lijst-items om mee te oefenen. Verander deze data niet: de tests rekenen erop.
// In je app heet dit type MediaItem en heeft het meer velden. Voor de lijst tellen alleen id en type.

export type MediaItem = {
  id: number;
  title: string;
  type: 'movie' | 'serie';
};

export const dune: MediaItem = { id: 101, title: 'Dune: Part Two', type: 'movie' };

export const wicked: MediaItem = { id: 106, title: 'Wicked', type: 'movie' };

// Let op: zelfde id als Dune, maar een serie. TMDB gebruikt aparte nummers voor films en series.
export const theLastOfUs: MediaItem = { id: 101, title: 'The Last of Us', type: 'serie' };

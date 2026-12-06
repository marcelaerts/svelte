// Dit bestand is al af. Gebruik het als voorbeeld voor serie.ts.

export type Movie = {
  id: number;
  overview: string;
  poster_path: string | null;
  release_date: string;
  title: string;
  vote_average: number;
};

export type MovieResult = Movie & {
  media_type: 'movie';
};

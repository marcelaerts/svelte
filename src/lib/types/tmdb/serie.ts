import type { Credits, Genre, Videos } from '#lib/types/tmdb/common.ts';

export type Serie = {
  backdrop_path: string | null;
  first_air_date: string;
  id: number;
  name: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  vote_average: number;
};

export type SerieDetails = Serie & {
  credits: Credits;
  genres: Genre[];
  number_of_seasons: number;
  videos: Videos;
};

export type SerieResult = Serie & {
  media_type: 'tv';
};

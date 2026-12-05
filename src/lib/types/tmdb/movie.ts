import type { Credits, Genre, Videos } from '#lib/types/tmdb/common.ts';

export type Movie = {
  backdrop_path: string | null;
  id: number;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  title: string;
  vote_average: number;
};

export type MovieDetails = Movie & {
  credits: Credits;
  genres: Genre[];
  runtime: number | null;
  videos: Videos;
};

export type MovieResult = Movie & {
  media_type: 'movie';
};

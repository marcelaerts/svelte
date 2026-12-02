import type { Movie } from '#lib/types/tmdb/movie.ts';
import type { Serie } from '#lib/types/tmdb/serie.ts';

export type MovieSearchResult = Movie & {
  media_type: 'movie';
};

export type SerieSearchResult = Serie & {
  media_type: 'tv';
};

export type PersonSearchResult = {
  media_type: 'person';
};

export type SearchResult = MovieSearchResult | SerieSearchResult | PersonSearchResult;

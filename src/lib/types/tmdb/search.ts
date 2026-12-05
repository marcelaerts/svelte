import type { MovieResult } from '#lib/types/tmdb/movie.ts';
import type { PersonResult } from '#lib/types/tmdb/person.ts';
import type { SerieResult } from '#lib/types/tmdb/serie.ts';

export type SearchResult = MovieResult | SerieResult | PersonResult;

import type { MovieResult } from '#lib/types/tmdb/movie.ts';
import type { SerieResult } from '#lib/types/tmdb/serie.ts';

export type CombinedCredits = {
  cast: (MovieResult | SerieResult)[];
};

export type Person = {
  biography: string;
  birthday: string | null;
  name: string;
  profile_path: string | null;
};

export type PersonDetails = Person & {
  combined_credits: CombinedCredits;
};

export type PersonResult = {
  media_type: 'person';
};

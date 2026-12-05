import { tmdbApi, toMediaItem } from '#lib/server/tmdb.ts';
import type { PersonDetails } from '#lib/types/tmdb/index.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
  const endpoint = `/person/${params.id}`;
  const queryParams = {
    append_to_response: 'combined_credits'
  };

  const { combined_credits, ...person } = await tmdbApi<PersonDetails>(endpoint, queryParams);

  const seenCredits = new Set<string>();

  const credits = combined_credits.cast
    .toSorted((a, b) => b.popularity - a.popularity)
    .filter((credit) => {
      const key = `${credit.media_type}-${credit.id}`;
      if (seenCredits.has(key)) return false;
      seenCredits.add(key);
      return true;
    })
    .slice(0, 10)
    .map(toMediaItem);

  return { person, credits };
};

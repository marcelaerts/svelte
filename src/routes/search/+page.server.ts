import { movieToMediaItem, serieToMediaItem, tmdbApi } from '#lib/server/tmdb.ts';
import type { PaginatedResponse, SearchResult } from '#lib/types/tmdb/index.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
  const searchValue = url.searchParams.get('q')?.trim();
  if (!searchValue) return { results: [], searchValue: '' };

  const endpoint = '/search/multi';
  const queryParams = {
    query: searchValue
  };

  const searchResults = await tmdbApi<PaginatedResponse<SearchResult>>(endpoint, queryParams);
  const results = searchResults.results
    .filter((result) => result.media_type !== 'person')
    .map((result) =>
      result.media_type === 'movie' ? movieToMediaItem(result) : serieToMediaItem(result)
    );

  return { results, searchValue };
};

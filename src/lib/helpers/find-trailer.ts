import type { Video } from '#lib/types/tmdb/index.ts';

export const findTrailer = (videos: Video[]): Video | undefined =>
  videos.find(({ site, type }) => site === 'YouTube' && type === 'Trailer');

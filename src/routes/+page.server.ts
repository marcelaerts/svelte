import { tmdbApi, toMediaItem } from '#lib/server/tmdb.ts';
import type { Movie, PaginatedResponse, Serie } from '#lib/types/tmdb/index.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
  const [trendingMovies, popularMovies, topRatedMovies, popularSeries] = await Promise.all([
    tmdbApi<PaginatedResponse<Movie>>('/trending/movie/week'),
    tmdbApi<PaginatedResponse<Movie>>('/movie/popular'),
    tmdbApi<PaginatedResponse<Movie>>('/movie/top_rated'),
    tmdbApi<PaginatedResponse<Serie>>('/tv/popular')
  ]);
  const randomTrendingIndex = Math.floor(Math.random() * trendingMovies.results.length);
  const heroMovie = trendingMovies.results[randomTrendingIndex];
  return {
    trendingMovies: trendingMovies.results.map(toMediaItem),
    popularMovies: popularMovies.results.map(toMediaItem),
    topRatedMovies: topRatedMovies.results.map(toMediaItem),
    popularSeries: popularSeries.results.map(toMediaItem),
    heroMovie
  };
};

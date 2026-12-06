import type { Genre, Movie, Serie } from './data.ts';

export const IMAGE_URL = 'https://image.tmdb.org/t/p/w500';
export const FALLBACK_IMAGE = '/no-poster.png';

export type MediaItem = {
  id: number;
  image: string | null;
  title: string;
  year: number;
};

const buildImageUrl = (path: string): string => `${IMAGE_URL}${path}`;

// 6a. Volledige poster-URL. Heeft de film geen poster, dan FALLBACK_IMAGE.
export const getPosterUrl = (movie: Movie): string => {
  if (movie.poster_path === null) return FALLBACK_IMAGE;
  return buildImageUrl(movie.poster_path);
};

// 6b. Naam van de serie met het jaar erachter: 'Arcane (2021)'.
export const getSerieLabel = (serie: Serie): string =>
  `${serie.name} (${serie.first_air_date.slice(0, 4)})`;

// 6c. Het jaar waarin de film uitkwam, als getal.
export const getReleaseYear = (movie: Movie): number => Number(movie.release_date.slice(0, 4));

// 6d. Naam van een genre. Onbekend id: 'Onbekend'.
export const getGenreName = (genres: Genre[], id: number): string =>
  genres.find((genre) => genre.id === id)?.name ?? 'Onbekend';

// 6e. Zet een film om naar een MediaItem voor een kaartje.
export const toMediaItem = (movie: Movie): MediaItem => ({
  id: movie.id,
  image: movie.poster_path,
  title: movie.title,
  year: getReleaseYear(movie)
});

console.log(toMediaItem);

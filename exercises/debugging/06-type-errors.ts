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
// Was:
// export const getPosterUrl = (movie: Movie): string => buildImageUrl(movie.poster_path);
// Les: poster_path is string | null; een guard clause maakt het daarna een string (narrowing).
export const getPosterUrl = (movie: Movie): string => {
  if (movie.poster_path === null) return FALLBACK_IMAGE;
  return buildImageUrl(movie.poster_path);
};

// 6b. Naam van de serie met het jaar erachter: 'Arcane (2021)'.
// Was:
// export const getSerieLabel = (serie: Serie): string =>
//   `${serie.title} (${serie.first_air_date.slice(0, 4)})`;
// Les: in TMDB heeft een film `title`, een serie `name`.
export const getSerieLabel = (serie: Serie): string =>
  `${serie.name} (${serie.first_air_date.slice(0, 4)})`;

// 6c. Het jaar waarin de film uitkwam, als getal.
// Was:
// export const getReleaseYear = (movie: Movie): number => movie.release_date.slice(0, 4);
// Les: slice geeft een string; de functie belooft een number.
export const getReleaseYear = (movie: Movie): number => Number(movie.release_date.slice(0, 4));

// 6d. Naam van een genre. Onbekend id: 'Onbekend'.
// Was:
// export const getGenreName = (genres: Genre[], id: number): string =>
//   genres.find((genre) => genre.id === id).name;
// Les: find kan undefined geven; ?. en ?? vangen dat op.
export const getGenreName = (genres: Genre[], id: number): string =>
  genres.find((genre) => genre.id === id)?.name ?? 'Onbekend';

// 6e. Zet een film om naar een MediaItem voor een kaartje.
// Was:
// export const toMediaItem = (movie: Movie): MediaItem => ({
//   id: movie.id,
//   image: movie.poster_path,
//   title: movie.title
// });
// Les: een object moet alle verplichte velden van zijn type hebben.
export const toMediaItem = (movie: Movie): MediaItem => ({
  id: movie.id,
  image: movie.poster_path,
  title: movie.title,
  year: getReleaseYear(movie)
});

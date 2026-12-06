// In dit bestand staan 5 typefouten, één per functie. Er staat geen "Nog niet gemaakt": de code is al
// geschreven, maar klopt niet. Zoek de fouten met VS Code (rode kronkels, hover erover) of met
// `pnpm exec tsc -p exercises/ts-types`, en los ze één voor één op.
// De types hieronder kloppen: verander die niet. De fouten zitten in de functies.
// Niet toegestaan: `any`, `as` of `@ts-ignore`. Die verstoppen de fout alleen.

type Movie = {
  id: number;
  poster_path: string | null;
  release_date: string;
  title: string;
};

type Serie = {
  first_air_date: string;
  id: number;
  name: string;
};

type MediaItem = {
  id: number;
  posterUrl: string;
  title: string;
  type: 'movie' | 'serie';
};

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const PLACEHOLDER_POSTER = '/placeholder.jpg';

// 7a. Het jaartal als getal, bijv. 2024.
export const getYear = (movie: Movie): number => movie.release_date.slice(0, 4);

// 7b. De naam van een serie.
export const getSerieName = (serie: Serie): string => serie.title;

// 7c. De volledige poster-url, of PLACEHOLDER_POSTER als de film geen poster heeft.
export const getPosterUrl = (movie: Movie): string => {
  const path: string = movie.poster_path;
  return IMAGE_BASE_URL + path;
};

// 7d. Een film omzetten naar een MediaItem voor een kaartje.
export const toMediaItem = (movie: Movie): MediaItem => {
  return { id: movie.id, posterUrl: getPosterUrl(movie), title: movie.title };
};

const findMovie = (movies: Movie[], id: number): Movie | undefined =>
  movies.find((movie) => movie.id === id);

// 7e. Op een detailpagina komt het id uit de url (params.id). Zoek daarmee de film op.
export const findMovieByParam = (movies: Movie[], params: { id: string }): Movie | undefined =>
  findMovie(movies, params.id);

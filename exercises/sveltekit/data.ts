// Vereenvoudigde TMDB-data om mee te oefenen. Verander deze data niet: de tests rekenen erop.

export const BASE_URL = 'https://api.themoviedb.org/3';

export type Movie = {
  id: number;
  poster_path: string | null;
  title: string;
  vote_average: number;
};

export type PaginatedResponse<T> = {
  page: number;
  results: T[];
  total_pages: number;
};

export const dune: Movie = {
  id: 693134,
  poster_path: '/dune.jpg',
  title: 'Dune: Part Two',
  vote_average: 8.1
};

export const popularMovies: PaginatedResponse<Movie> = {
  page: 1,
  results: [
    dune,
    { id: 1022789, poster_path: '/inside-out.jpg', title: 'Inside Out 2', vote_average: 7.6 }
  ],
  total_pages: 1
};

export const trendingMovies: PaginatedResponse<Movie> = {
  page: 1,
  results: [
    { id: 945961, poster_path: null, title: 'Alien: Romulus', vote_average: 7.2 },
    { id: 346698, poster_path: '/barbie.jpg', title: 'Barbie', vote_average: 7.0 }
  ],
  total_pages: 1
};

export const topRatedMovies: PaginatedResponse<Movie> = {
  page: 1,
  results: [
    { id: 238, poster_path: '/godfather.jpg', title: 'The Godfather', vote_average: 8.7 },
    { id: 872585, poster_path: null, title: 'Oppenheimer', vote_average: 8.0 }
  ],
  total_pages: 1
};

export const searchResults: PaginatedResponse<Movie> = {
  page: 1,
  results: [dune, { id: 438631, poster_path: '/dune-2021.jpg', title: 'Dune', vote_average: 7.8 }],
  total_pages: 1
};

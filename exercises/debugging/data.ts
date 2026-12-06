// Vereenvoudigde TMDB-data om mee te oefenen. Verander deze data niet: de tests rekenen erop.

export type Movie = {
  genre_ids: number[];
  id: number;
  poster_path: string | null;
  release_date: string;
  runtime: number;
  title: string;
  vote_average: number;
  vote_count: number;
};

export type Serie = {
  first_air_date: string;
  id: number;
  name: string;
  poster_path: string | null;
};

export type Genre = {
  id: number;
  name: string;
};

export type Credit = {
  character: string;
  id: number;
  title: string;
};

export const movies: Movie[] = [
  {
    genre_ids: [878, 12],
    id: 101,
    poster_path: '/dune.jpg',
    release_date: '2024-02-27',
    runtime: 166,
    title: 'Dune: Part Two',
    vote_average: 8.1,
    vote_count: 6200
  },
  {
    genre_ids: [16, 10751],
    id: 102,
    poster_path: '/inside-out.jpg',
    release_date: '2024-06-11',
    runtime: 96,
    title: 'Inside Out 2',
    vote_average: 7.6,
    vote_count: 4800
  },
  {
    genre_ids: [18, 36],
    id: 103,
    poster_path: null,
    release_date: '2023-07-19',
    runtime: 180,
    title: 'Oppenheimer',
    vote_average: 8.0,
    vote_count: 9100
  },
  {
    genre_ids: [35, 12],
    id: 104,
    poster_path: '/barbie.jpg',
    release_date: '2023-07-21',
    runtime: 114,
    title: 'Barbie',
    vote_average: 7.0,
    vote_count: 8700
  },
  {
    genre_ids: [878, 27],
    id: 105,
    poster_path: null,
    release_date: '2024-08-13',
    runtime: 119,
    title: 'Alien: Romulus',
    vote_average: 7.2,
    vote_count: 3100
  },
  {
    genre_ids: [14, 10402],
    id: 106,
    poster_path: '/wicked.jpg',
    release_date: '2024-11-20',
    runtime: 160,
    title: 'Wicked',
    vote_average: 7.4,
    vote_count: 2300
  }
];

export const series: Serie[] = [
  { first_air_date: '2023-01-15', id: 201, name: 'The Last of Us', poster_path: '/tlou.jpg' },
  { first_air_date: '2021-11-06', id: 202, name: 'Arcane', poster_path: null }
];

export const genres: Genre[] = [
  { id: 12, name: 'Avontuur' },
  { id: 18, name: 'Drama' },
  { id: 27, name: 'Horror' },
  { id: 35, name: 'Komedie' },
  { id: 878, name: 'Sciencefiction' }
];

// Net als bij een echte acteur in TMDB: dezelfde film kan vaker voorkomen (andere rol).
export const credits: Credit[] = [
  { character: 'Paul Atreides', id: 1, title: 'Dune: Part Two' },
  { character: 'Willy Wonka', id: 2, title: 'Wonka' },
  { character: 'Paul (stem)', id: 1, title: 'Dune: Part Two' },
  { character: 'Laurie', id: 3, title: 'Little Women' },
  { character: 'Verteller', id: 2, title: 'Wonka' }
];

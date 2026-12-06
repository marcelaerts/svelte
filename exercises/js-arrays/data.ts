// Vereenvoudigde TMDB-data om mee te oefenen. Verander deze data niet: de tests rekenen erop.

export type Movie = {
  genre_ids: number[];
  id: number;
  poster_path: string | null;
  release_date: string;
  title: string;
  vote_average: number;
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
    title: 'Dune: Part Two',
    vote_average: 8.1
  },
  {
    genre_ids: [16, 10751],
    id: 102,
    poster_path: '/inside-out.jpg',
    release_date: '2024-06-11',
    title: 'Inside Out 2',
    vote_average: 7.6
  },
  {
    genre_ids: [18, 36],
    id: 103,
    poster_path: null,
    release_date: '2023-07-19',
    title: 'Oppenheimer',
    vote_average: 8.0
  },
  {
    genre_ids: [35, 12],
    id: 104,
    poster_path: '/barbie.jpg',
    release_date: '2023-07-21',
    title: 'Barbie',
    vote_average: 7.0
  },
  {
    genre_ids: [878, 27],
    id: 105,
    poster_path: null,
    release_date: '2024-08-13',
    title: 'Alien: Romulus',
    vote_average: 7.2
  },
  {
    genre_ids: [14, 10402],
    id: 106,
    poster_path: '/wicked.jpg',
    release_date: '2024-11-20',
    title: 'Wicked',
    vote_average: 7.4
  }
];

// Net als bij een echte acteur in TMDB: dezelfde film kan vaker voorkomen (andere rol).
export const credits: Credit[] = [
  { character: 'Paul Atreides', id: 1, title: 'Dune: Part Two' },
  { character: 'Willy Wonka', id: 2, title: 'Wonka' },
  { character: 'Paul (stem)', id: 1, title: 'Dune: Part Two' },
  { character: 'Laurie', id: 3, title: 'Little Women' },
  { character: 'Verteller', id: 2, title: 'Wonka' }
];

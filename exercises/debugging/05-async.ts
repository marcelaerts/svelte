import type { Movie } from './data.ts';

export const API_URL = 'https://api.themoviedb.org/3';

// Hulpfunctie (deze klopt): haalt een lijst films op en gooit een Error als TMDB geen 200 geeft.
const loadResults = async (fetchFn: typeof fetch, url: string): Promise<Movie[]> => {
  const response = await fetchFn(url);
  if (!response.ok) throw new Error(`TMDB antwoordde met ${response.status}`);

  const data = await response.json();
  return data.results;
};

// 5a. Haalt één film op. Kent TMDB de film niet (status 404), dan null.
export const getMovie = async (fetchFn: typeof fetch, id: number): Promise<Movie | null> => {
  const response = await fetchFn(`${API_URL}/movie/${id}`);
  if (!response.ok) return null;
  return response.json();
};

// 5b. Haalt meerdere films op, in dezelfde volgorde als `ids`.
export const getMovies = async (fetchFn: typeof fetch, ids: number[]): Promise<Movie[]> => {
  const promises = ids.map(async (id) => {
    const response = await fetchFn(`${API_URL}/movie/${id}`);
    return response.json();
  });
  const movies = await Promise.all(promises);

  return movies;
};

// 5c. Trending films. Gaat er iets mis (geen internet, TMDB down), dan een lege lijst.
export const getTrending = async (fetchFn: typeof fetch): Promise<Movie[]> => {
  try {
    return await loadResults(fetchFn, `${API_URL}/trending/movie/week`);
  } catch {
    return [];
  }
};

import type { Movie } from './data.ts';

export type HomeLoadEvent = { fetch: typeof fetch };

export type HomeData = { popular: Movie[]; topRated: Movie[]; trending: Movie[] };

// De drie lijsten van de homepage:
// popular → '/movie/popular', trending → '/trending/movie/week', topRated → '/movie/top_rated'

// 5a. Haal de drie lijsten op, **één voor één**: drie keer `await` onder elkaar.
// Geef { popular, trending, topRated } terug (alleen de `results` van elke lijst).
export const loadHomeOneByOne = (event: HomeLoadEvent): Promise<HomeData> => {
  throw new Error('Nog niet gemaakt');
};

// 5b. Precies hetzelfde resultaat, maar nu haal je de drie lijsten **tegelijk** op met Promise.all.
export const loadHome = (event: HomeLoadEvent): Promise<HomeData> => {
  throw new Error('Nog niet gemaakt');
};

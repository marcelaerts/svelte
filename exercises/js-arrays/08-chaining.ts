import { byGenre } from './03-filter.ts';
import { sortByRating } from './05-sort.ts';
import type { Movie } from './data.ts';

export type GenreRow = {
  id: number;
  items: Movie[];
  title: string;
};

// 8a. Geef een lijst met titels (strings) terug. Daarvoor doe je vier dingen na elkaar:
//   1. houd alleen films over die een poster hebben (poster_path is niet null)
//   2. zet ze op score (vote_average), hoogste eerst
//   3. houd alleen de bovenste films over: zoveel als de parameter `count` zegt
//      (count = 3 → alleen de top 3)
//   4. maak van elke film alleen de titel
// Voorbeeld met count = 2: ['Beste film', 'Op één na beste film']
// Schrijf het als één ketting: lijst.methode(...).methode(...)...
// De originele `movies` mag niet veranderen.
export const getTopTitles = (movies: Movie[], count: number): string[] =>
  movies
    .filter((movie) => movie.poster_path !== null)
    .toSorted((a, b) => b.vote_average - a.vote_average)
    .slice(0, count)
    .map((movie) => movie.title);

// 8b. Geef een GenreRow-object terug (zie het type hierboven). Daarvoor doe je dit na elkaar:
//   1. houd alleen films over waarvan genre_ids het genreId bevat → byGenre (in 03-filter.ts)
//   2. zet die op score, hoogste eerst                         → sortByRating (in 05-sort.ts)
//   3. geef een object terug met drie velden:
//        id:    het genreId dat je meekrijgt
//        title: de title die je meekrijgt
//        items: de films uit stap 2
// Voorbeeld: toGenreRow(movies, 878, 'Sciencefiction')
//   → { id: 878, title: 'Sciencefiction', items: [sciencefictionfilms, beste eerst] }
// byGenre en sortByRating moet je eerst importeren. Ze krijgen de lijst als argument
// mee, dus het resultaat van de ene functie geef je mee aan de andere.
export const toGenreRow = (movies: Movie[], genreId: number, title: string): GenreRow => {
  const items = sortByRating(byGenre(movies, genreId));
  return {
    id: genreId,
    title,
    items
  };
};

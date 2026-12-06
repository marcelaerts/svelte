import type { MediaItem } from './data.ts';

export const WATCH_LIST_KEY = 'watch-list';

// 5a. Bewaar de items als JSON in localStorage, onder WATCH_LIST_KEY.
// Bestaat localStorage niet (op de server)? Doe dan niets.
export const saveWatchList = (items: MediaItem[]): void => {
  throw new Error('Nog niet gemaakt');
};

// 5b. Haal de items weer op uit localStorage.
// Geef een lege array terug als: localStorage niet bestaat, er niets bewaard is,
// de tekst geen geldige JSON is, of er geen array uitkomt.
export const loadWatchList = (): MediaItem[] => {
  throw new Error('Nog niet gemaakt');
};

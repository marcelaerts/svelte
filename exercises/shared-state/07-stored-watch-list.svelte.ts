import { isSameItem } from './02-watch-list.ts';
import { createStorage } from './06-create-storage.ts';
import type { MediaItem } from './data.ts';

export const STORAGE_KEY = 'my-watch-list';

// 7a. Laad de items met een createStorage-helper voor STORAGE_KEY.
// Komt er geen array uit? Geef dan een lege array terug.
export const loadItems = (): MediaItem[] => {
  throw new Error('Nog niet gemaakt');
};

// Je reactieve lijst uit stap 3, maar nu onthoudt hij alles in localStorage.
// In je app exporteer je één instantie. Hier exporteren we de klasse, zodat elke test een verse lijst kan maken.
export class StoredWatchList {
  // 7b. Reactief, en bij het maken van de lijst meteen gevuld met loadItems().
  items: MediaItem[] = [];

  get count(): number {
    throw new Error('Nog niet gemaakt');
  }

  has(item: MediaItem): boolean {
    throw new Error('Nog niet gemaakt');
  }

  // 7c. add en remove slaan de lijst op na elke wijziging.
  add(item: MediaItem): void {
    throw new Error('Nog niet gemaakt');
  }

  remove(item: MediaItem): void {
    throw new Error('Nog niet gemaakt');
  }

  toggle(item: MediaItem): void {
    throw new Error('Nog niet gemaakt');
  }
}

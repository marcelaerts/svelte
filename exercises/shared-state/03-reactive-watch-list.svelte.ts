import { isSameItem } from './02-watch-list.ts';
import type { MediaItem } from './data.ts';

// Dezelfde lijst als in stap 2, maar nu in een .svelte.ts-bestand. Alleen daarin werken runes zoals $state.
export class WatchList {
  // 3b. Maak dit veld reactief met $state. De rest van de klasse hoeft daarvoor niet te veranderen.
  items: MediaItem[] = [];

  // 3a. Neem je methodes uit stap 2 over (count, has, add, remove, toggle).
  get count(): number {
    throw new Error('Nog niet gemaakt');
  }

  has(item: MediaItem): boolean {
    throw new Error('Nog niet gemaakt');
  }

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

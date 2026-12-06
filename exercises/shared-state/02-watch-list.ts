import type { MediaItem } from './data.ts';

// 2a. Zijn a en b hetzelfde item? Dat is zo als id én type gelijk zijn.
export const isSameItem = (a: MediaItem, b: MediaItem): boolean => {
  throw new Error('Nog niet gemaakt');
};

// Een gewone klasse, nog zonder Svelte. Dit is de "kijklijst" uit je app, maar dan los te testen.
export class WatchList {
  items: MediaItem[] = [];

  // 2b. Hoeveel items staan er in de lijst? Een getter: je gebruikt hem als `list.count`, zonder haakjes.
  get count(): number {
    throw new Error('Nog niet gemaakt');
  }

  // 2c. Staat dit item in de lijst?
  has(item: MediaItem): boolean {
    throw new Error('Nog niet gemaakt');
  }

  // 2d. Voeg het item toe, maar nooit dubbel.
  add(item: MediaItem): void {
    throw new Error('Nog niet gemaakt');
  }

  // 2e. Haal het item uit de lijst.
  remove(item: MediaItem): void {
    throw new Error('Nog niet gemaakt');
  }

  // 2f. Staat het erin? Dan eruit. Staat het er niet in? Dan erin.
  toggle(item: MediaItem): void {
    throw new Error('Nog niet gemaakt');
  }
}

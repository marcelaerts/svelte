// Geen oefening: dit bestand speelt de pagina "Mijn lijst", die alle titels laat zien.
import { sharedList } from './04-shared-list.svelte.ts';
import type { MediaItem } from './data.ts';

export const getMyListTitles = (): string[] => {
  return sharedList.items.map((item) => item.title);
};

export const clickRemoveButton = (item: MediaItem): void => {
  sharedList.remove(item);
};

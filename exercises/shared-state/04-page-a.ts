// Geen oefening: dit bestand speelt de detailpagina van een film, met de knop "Mijn lijst".
import { sharedList } from './04-shared-list.svelte.ts';
import type { MediaItem } from './data.ts';

export const clickMyListButton = (item: MediaItem): void => {
  sharedList.toggle(item);
};

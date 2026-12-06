import { WatchList } from './03-reactive-watch-list.svelte.ts';

// Gooit een fout, zodat je ziet dat je hier nog iets moet doen. Mag weg als je klaar bent.
const notMadeYet = (): never => {
  throw new Error('Nog niet gemaakt');
};

// 4a. Vervang `notMadeYet()` door één nieuwe WatchList uit stap 3.
// Kijk daarna in 04-page-a.ts en 04-page-b.ts: die importeren allebei `sharedList`.
export const sharedList: WatchList = notMadeYet();

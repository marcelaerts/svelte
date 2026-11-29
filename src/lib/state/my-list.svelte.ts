import { getFromStorage, saveToStorage } from '#lib/helpers/local-storage.ts';
import type { MediaItem } from '#lib/types/media.ts';

const STORAGE_KEY = 'my-list';

function isSameItem(a: MediaItem, b: MediaItem) {
  return a.id === b.id && a.type === b.type;
}

class MyList {
  items = $state<MediaItem[]>(getFromStorage(STORAGE_KEY, []));

  has(item: MediaItem) {
    return this.items.some((listItem) => isSameItem(listItem, item));
  }

  add(item: MediaItem) {
    if (this.has(item)) return;
    this.items.push(item);
    saveToStorage(STORAGE_KEY, this.items);
  }

  remove(item: MediaItem) {
    this.items = this.items.filter((listItem) => !isSameItem(listItem, item));
    saveToStorage(STORAGE_KEY, this.items);
  }

  toggle(item: MediaItem) {
    if (this.has(item)) {
      this.remove(item);
    } else {
      this.add(item);
    }
  }
}

export const myList = new MyList();

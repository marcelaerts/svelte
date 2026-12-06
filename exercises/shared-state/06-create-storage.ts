// Wat createStorage teruggeeft: een object met twee functies.
export type StorageHelper<T> = {
  load: () => T;
  save: (value: T) => void;
};

// Maak eerst stap 5 af. Deze helper doet hetzelfde, maar werkt voor elke key en elk soort waarde.
// <T> is een type-parameter: bij createStorage<number[]> wordt T overal number[].
export const createStorage = <T>(key: string, fallback: T): StorageHelper<T> => {
  // 6a. save: bewaar value als JSON onder key. Op de server: niets doen.
  // 6b. load: geef de bewaarde waarde terug, of fallback (server, niets bewaard, kapotte JSON).
  throw new Error('Nog niet gemaakt');
};

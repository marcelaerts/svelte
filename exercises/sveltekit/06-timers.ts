// 6a. Geeft een nieuwe functie terug. Roep je die aan, dan wordt `callback` pas na `delay` ms uitgevoerd.
// Roep je hem binnen die tijd opnieuw aan? Dan begint het wachten opnieuw: alleen de laatste aanroep telt.
export const debounce = (callback: () => void, delay: number): (() => void) => {
  throw new Error('Nog niet gemaakt');
};

export type DelayedFlag = {
  start: () => void;
  stop: () => void;
  readonly visible: boolean;
};

// 6b. Een vlag zoals in je NavigationLoader: na `start()` wordt `visible` pas true als er
// `delay` ms voorbij zijn. `stop()` maakt `visible` meteen false en ruimt een lopende timer op.
export const createDelayedFlag = (delay: number): DelayedFlag => {
  throw new Error('Nog niet gemaakt');
};

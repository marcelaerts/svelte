// Een klasse is een bouwtekening. Met `new Counter()` maak je er een echt object van (een instantie).
// `count` is een veld: elke instantie heeft er zijn eigen. Binnen een methode bereik je het met `this`.

export class Counter {
  count = 0;

  // 1a. Verhoog count met 1.
  increment(): void {
    throw new Error('Nog niet gemaakt');
  }

  // 1b. Verlaag count met 1, maar nooit onder 0.
  decrement(): void {
    throw new Error('Nog niet gemaakt');
  }

  // 1c. Zet count terug naar 0.
  reset(): void {
    throw new Error('Nog niet gemaakt');
  }
}

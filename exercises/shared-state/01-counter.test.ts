import { describe, expect, it } from 'vitest';
import { Counter } from './01-counter.ts';

describe('1a. increment', () => {
  it('begint op 0', () => {
    expect(new Counter().count).toBe(0);
  });

  it('telt 1 op per keer', () => {
    const counter = new Counter();
    counter.increment();
    counter.increment();
    expect(counter.count).toBe(2);
  });
});

describe('1b. decrement', () => {
  it('telt 1 af', () => {
    const counter = new Counter();
    counter.increment();
    counter.increment();
    counter.decrement();
    expect(counter.count).toBe(1);
  });

  it('gaat nooit onder 0', () => {
    const counter = new Counter();
    counter.decrement();
    expect(counter.count).toBe(0);
  });
});

describe('1c. reset', () => {
  it('zet de teller terug op 0', () => {
    const counter = new Counter();
    counter.increment();
    counter.increment();
    counter.reset();
    expect(counter.count).toBe(0);
  });
});

describe('1. twee instanties', () => {
  it('hebben elk hun eigen count', () => {
    const likes = new Counter();
    const views = new Counter();
    likes.increment();
    views.increment();
    views.increment();
    expect(likes.count).toBe(1);
    expect(views.count).toBe(2);
  });
});

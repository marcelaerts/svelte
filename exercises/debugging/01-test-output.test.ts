import { describe, expect, it } from 'vitest';
import { formatRuntime, getAverageScore, getHighlyRated } from './01-test-output.ts';
import { movies } from './data.ts';

const ids = (list: { id: number }[]) => list.map((item) => item.id);

describe('1a. getHighlyRated', () => {
  it('films vanaf 7.5', () => {
    expect(ids(getHighlyRated(movies, 7.5))).toEqual([101, 102, 103]);
  });

  it('een film met precies de minimumscore telt mee', () => {
    expect(ids(getHighlyRated(movies, 8))).toEqual([101, 103]);
  });
});

describe('1b. getAverageScore', () => {
  it('gemiddelde van twee films', () => {
    expect(getAverageScore([movies[0], movies[1]])).toBeCloseTo(7.85);
  });

  it('gemiddelde van alle films', () => {
    expect(getAverageScore(movies)).toBeCloseTo(7.55);
  });
});

describe('1c. formatRuntime', () => {
  it('125 minuten', () => {
    expect(formatRuntime(125)).toBe('2u 5m');
  });

  it('166 minuten', () => {
    expect(formatRuntime(166)).toBe('2u 46m');
  });

  it('90 minuten', () => {
    expect(formatRuntime(90)).toBe('1u 30m');
  });
});

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createDelayedFlag, debounce } from './06-timers.ts';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('6a. debounce', () => {
  it('voert de callback niet meteen uit', () => {
    const callback = vi.fn();
    debounce(callback, 750)();
    expect(callback).not.toHaveBeenCalled();
  });

  it('voert de callback uit na de vertraging', () => {
    const callback = vi.fn();
    debounce(callback, 750)();
    vi.advanceTimersByTime(750);
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('snel achter elkaar typen: alleen de laatste aanroep telt', () => {
    const callback = vi.fn();
    const search = debounce(callback, 750);

    search();
    vi.advanceTimersByTime(500);
    search();
    vi.advanceTimersByTime(500);
    search();
    vi.advanceTimersByTime(749);
    expect(callback).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('elke debounced functie heeft een eigen timer', () => {
    const search = vi.fn();
    const save = vi.fn();
    const debouncedSearch = debounce(search, 750);
    const debouncedSave = debounce(save, 750);

    debouncedSearch();
    debouncedSave();
    vi.advanceTimersByTime(750);

    expect(search).toHaveBeenCalledTimes(1);
    expect(save).toHaveBeenCalledTimes(1);
  });
});

describe('6b. createDelayedFlag', () => {
  it('is eerst niet zichtbaar', () => {
    expect(createDelayedFlag(200).visible).toBe(false);
  });

  it('wordt pas zichtbaar na de vertraging', () => {
    const flag = createDelayedFlag(200);
    flag.start();
    vi.advanceTimersByTime(199);
    expect(flag.visible).toBe(false);

    vi.advanceTimersByTime(1);
    expect(flag.visible).toBe(true);
  });

  it('stop verbergt hem meteen', () => {
    const flag = createDelayedFlag(200);
    flag.start();
    vi.advanceTimersByTime(300);
    flag.stop();
    expect(flag.visible).toBe(false);
  });

  it('snel klaar met laden? dan nooit zichtbaar', () => {
    const flag = createDelayedFlag(200);
    flag.start();
    vi.advanceTimersByTime(100);
    flag.stop();
    vi.advanceTimersByTime(500);
    expect(flag.visible).toBe(false);
  });

  it('stop ruimt de timer op', () => {
    const flag = createDelayedFlag(200);
    flag.start();
    flag.stop();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('twee keer start: er loopt maar één timer', () => {
    const flag = createDelayedFlag(200);
    flag.start();
    flag.start();
    expect(vi.getTimerCount()).toBe(1);
  });

  it('kan opnieuw gestart worden', () => {
    const flag = createDelayedFlag(200);
    flag.start();
    vi.advanceTimersByTime(200);
    flag.stop();

    flag.start();
    expect(flag.visible).toBe(false);
    vi.advanceTimersByTime(200);
    expect(flag.visible).toBe(true);
  });
});

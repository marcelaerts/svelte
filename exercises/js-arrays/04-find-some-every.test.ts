import { describe, expect, it } from 'vitest';
import { allHavePoster, findById, hasGenre, isInList } from './04-find-some-every.ts';
import { movies } from './data.ts';

describe('4a. findById', () => {
  it('vindt Barbie', () => {
    expect(findById(movies, 104)?.title).toBe('Barbie');
  });

  it('geeft undefined bij een onbekend id', () => {
    expect(findById(movies, 999)).toBeUndefined();
  });
});

describe('4b. hasGenre', () => {
  it('horror (27) zit erin', () => {
    expect(hasGenre(movies, 27)).toBe(true);
  });

  it('genre 99 niet', () => {
    expect(hasGenre(movies, 99)).toBe(false);
  });
});

describe('4c. allHavePoster', () => {
  it('niet alle films hebben een poster', () => {
    expect(allHavePoster(movies)).toBe(false);
  });

  it('de eerste twee wel', () => {
    expect(allHavePoster(movies.slice(0, 2))).toBe(true);
  });
});

describe('4d. isInList', () => {
  const list = [movies[0], movies[2]];

  it('vindt een film die in de lijst staat', () => {
    expect(isInList(list, movies[0])).toBe(true);
  });

  it('vindt hem ook als het een kopie is (bijv. na localStorage)', () => {
    const copy = { ...movies[0] };
    expect(isInList(list, copy)).toBe(true);
  });

  it('geeft false voor een film die er niet in staat', () => {
    expect(isInList(list, movies[1])).toBe(false);
  });
});

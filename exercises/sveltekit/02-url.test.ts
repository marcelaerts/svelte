import { describe, expect, it } from 'vitest';
import { buildSearchHref, getQuery, withPage } from './02-url.ts';

const ORIGIN = 'http://localhost:5173';

describe('2a. getQuery', () => {
  it('leest q uit de url', () => {
    expect(getQuery(new URL(`${ORIGIN}/search?q=dune`))).toBe('dune');
  });

  it('haalt spaties aan begin en eind weg', () => {
    expect(getQuery(new URL(`${ORIGIN}/search?q=%20%20star%20wars%20`))).toBe('star wars');
  });

  it('geen q? dan een lege string', () => {
    expect(getQuery(new URL(`${ORIGIN}/search`))).toBe('');
  });

  it('lege q? ook een lege string', () => {
    expect(getQuery(new URL(`${ORIGIN}/search?q=`))).toBe('');
  });
});

describe('2b. buildSearchHref', () => {
  it('zet de zoekterm in q', () => {
    expect(buildSearchHref('dune')).toBe('/search?q=dune');
  });

  it('trimt de zoekterm, en een spatie wordt een +', () => {
    expect(buildSearchHref('  star wars ')).toBe('/search?q=star+wars');
  });

  it('codeert lastige tekens zoals &', () => {
    expect(buildSearchHref('tom & jerry')).toBe('/search?q=tom+%26+jerry');
  });

  it('lege zoekterm geeft /search', () => {
    expect(buildSearchHref('')).toBe('/search');
  });

  it('alleen spaties geeft ook /search', () => {
    expect(buildSearchHref('   ')).toBe('/search');
  });
});

describe('2c. withPage', () => {
  it('voegt page toe en laat q staan', () => {
    expect(withPage(new URL(`${ORIGIN}/search?q=dune`), 2)).toBe('/search?q=dune&page=2');
  });

  it('vervangt een bestaande page', () => {
    expect(withPage(new URL(`${ORIGIN}/search?q=dune&page=2`), 3)).toBe('/search?q=dune&page=3');
  });

  it('pagina 1 haalt page weg', () => {
    expect(withPage(new URL(`${ORIGIN}/search?q=dune&page=3`), 1)).toBe('/search?q=dune');
  });

  it('pagina 1 zonder andere parameters geeft alleen het pad', () => {
    expect(withPage(new URL(`${ORIGIN}/movies?page=2`), 1)).toBe('/movies');
  });

  it('verandert de originele url niet', () => {
    const url = new URL(`${ORIGIN}/search?q=dune`);
    withPage(url, 5);
    expect(url.search).toBe('?q=dune');
  });
});

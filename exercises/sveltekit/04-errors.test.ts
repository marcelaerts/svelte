import { error, isHttpError } from '@sveltejs/kit';
import { describe, expect, it } from 'vitest';
import { getErrorStatus, loadMovie } from './04-errors.ts';
import { dune } from './data.ts';
import { createFakeFetch, createTmdbFetch, firstFetchUrl, jsonResponse } from './test-helpers.ts';

// Vangt op wat een functie gooit, zodat de test het kan bekijken.
const catchThrown = async (run: () => Promise<unknown>): Promise<unknown> => {
  try {
    await run();
  } catch (thrown) {
    return thrown;
  }
  throw new Error('Er werd niets gegooid');
};

describe('4a. loadMovie', () => {
  it('haalt de film op met de juiste url', async () => {
    const fetch = createTmdbFetch();
    await loadMovie({ fetch, params: { id: '693134' } });
    expect(firstFetchUrl(fetch)).toBe('https://api.themoviedb.org/3/movie/693134?language=nl-NL');
  });

  it('geeft { movie } terug', async () => {
    const fetch = createTmdbFetch();
    expect(await loadMovie({ fetch, params: { id: '693134' } })).toEqual({ movie: dune });
  });

  it('API zegt 404: gooit error(404) van SvelteKit', async () => {
    const fetch = createTmdbFetch();
    const thrown = await catchThrown(() => loadMovie({ fetch, params: { id: '1' } }));
    expect(thrown).toMatchObject({ status: 404, body: { message: 'Film niet gevonden' } });
    expect(isHttpError(thrown, 404)).toBe(true);
  });

  it('andere fout van de API: gooit error(500)', async () => {
    const fetch = createFakeFetch(() => jsonResponse({ status_message: 'Invalid API key' }, 401));
    const thrown = await catchThrown(() => loadMovie({ fetch, params: { id: '693134' } }));
    expect(thrown).toMatchObject({
      status: 500,
      body: { message: 'Het ophalen van de film is mislukt' }
    });
    expect(isHttpError(thrown, 500)).toBe(true);
  });
});

describe('4b. getErrorStatus', () => {
  it('error(404) geeft 404', async () => {
    const thrown = await catchThrown(async () => error(404, 'Niet gevonden'));
    expect(getErrorStatus(thrown)).toBe(404);
  });

  it('error(503) geeft 503', async () => {
    const thrown = await catchThrown(async () => error(503, 'In onderhoud'));
    expect(getErrorStatus(thrown)).toBe(503);
  });

  it('een gewone Error geeft 500', () => {
    expect(getErrorStatus(new Error('Boem'))).toBe(500);
  });

  it('iets dat geen fout is geeft ook 500', () => {
    expect(getErrorStatus('oeps')).toBe(500);
  });
});

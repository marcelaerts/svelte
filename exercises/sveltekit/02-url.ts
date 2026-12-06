// 2a. Geeft de zoekterm uit `?q=...` terug, zonder spaties aan het begin of eind.
// Geen `q` in de url? Dan een lege string.
export const getQuery = (url: URL): string => {
  throw new Error('Nog niet gemaakt');
};

// 2b. Maakt de link naar de zoekpagina. Lege zoekterm (of alleen spaties)? Dan gewoon '/search'.
// Anders '/search?q=...', met de getrimde zoekterm netjes gecodeerd. Gebruik URLSearchParams.
export const buildSearchHref = (query: string): string => {
  throw new Error('Nog niet gemaakt');
};

// 2c. Geeft pad + zoekparameters terug met `page` ingesteld op `page`. Andere parameters blijven staan.
// Pagina 1 is de standaard: dan haal je `page` juist weg. Verander de originele `url` niet!
export const withPage = (url: URL, page: number): string => {
  throw new Error('Nog niet gemaakt');
};

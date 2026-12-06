// Vereenvoudigde TMDB-data, zoals de API hem terugstuurt. Verander deze data niet: de tests rekenen erop.
// Er staan bewust GEEN types bij. Die maak jij in de stappen.
// Tip: hover in VS Code over een naam (bijv. duneJson). Dan zie je welk type TypeScript zelf afleidt.

export const duneJson = {
  id: 693134,
  overview: 'Paul Atreides sluit zich aan bij de Fremen.',
  poster_path: '/dune.jpg',
  release_date: '2024-02-27',
  title: 'Dune: Part Two',
  vote_average: 8.1
};

// Niet elke film heeft een poster. TMDB stuurt dan null.
export const oppenheimerJson = {
  id: 872585,
  overview: 'Het verhaal van de man achter de atoombom.',
  poster_path: null,
  release_date: '2023-07-19',
  title: 'Oppenheimer',
  vote_average: 8.0
};

// Een serie heeft name in plaats van title, en first_air_date in plaats van release_date.
export const strangerThingsJson = {
  first_air_date: '2016-07-15',
  id: 66732,
  name: 'Stranger Things',
  overview: 'Een jongen verdwijnt in een klein stadje.',
  poster_path: '/stranger-things.jpg',
  vote_average: 8.6
};

export const zendayaJson = {
  id: 505710,
  known_for_department: 'Acting',
  name: 'Zendaya',
  profile_path: '/zendaya.jpg'
};

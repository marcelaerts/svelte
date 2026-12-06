# Mini-cursus: TypeScript-types

In je Netflix-app knoop je steeds bestanden aan elkaar met types: `Movie`, `MovieResult`, `SearchResult`, `PaginatedResponse<T>`, `MediaItem`. Deze cursus oefent dat **los van Svelte**, met TMDB-data die je al kent. Je leert types schrijven, combineren en generiek maken, en vooral: **zelf zien of je types kloppen**.

## Zo werk je

1. Start de tests in een aparte terminal: `pnpm exercises:types`. Ze blijven draaien en lopen opnieuw zodra je opslaat.
   Alleen één stap bekijken? `pnpm exercises:types 03`. TypeScript controleert dan alleen de tests van die stap en de bestanden die ze importeren.
2. Open het bestand van de stap (bijv. `03-combine.ts`). Daar staan `unknown`-types en functies die `Nog niet gemaakt` gooien: alle tests zijn **rood**.
3. Lees eerst de docs bij de stap. Vervang daarna `unknown` en de `throw` door je eigen code.
4. Rood? **Lees de foutmelding** (zie hieronder). Hover in VS Code over de rode kronkel. Pas daarna om een hint vragen.
5. Alles groen? Vink de stap af.

In `data.ts` staat ruwe TMDB-data **zonder** types. Kijk daar eerst even rond: daar baseer je je types op.

### Twee soorten tests

In deze cursus draait elke test twee keer:

- **Gewoon** (`❯ 03-combine.test.ts`): voert je code uit en vergelijkt `Expected` met `Received`, net als bij de arrays-cursus.
- **Als typecheck** (`❯ TS 03-combine.test.ts`): TypeScript controleert alleen of de types kloppen. Er wordt niets uitgevoerd.

Veel tests zijn pure typetests. Die zie je bij de gewone run altijd groen, en alleen bij `TS` rood. Kijk dus naar allebei.

Een typefout in een bestand dat géén test is (bijvoorbeeld in je eigen `03-combine.ts`) zie je onderaan als **Unhandled Source Error**. Ook dat telt als rood.

### Hoe lees je een typefout?

```
FAIL  01-object-types.test.ts:28 > 1a. Movie > een score als tekst mag niet
TypeCheckError: Unused '@ts-expect-error' directive.
 ❯ 01-object-types.test.ts:29:5
```

- **Welke test**: na `FAIL` staan het bestand, de regel van de test en de naam.
- **Wat**: na `TypeCheckError:` staat de melding van TypeScript.
- **Waar precies**: `bestand:regel:kolom`. Daaronder zie je de regel zelf, met een `^` onder de plek.

De meldingen die je het vaakst ziet:

- `Type 'X' is not assignable to type 'Y'`: je geeft X, maar er wordt Y verwacht. Lees het als "X past niet in Y". Staan er meer regels onder? Die zeggen welk veld precies niet past.
- `Property 'x' does not exist on type 'Y'`: Y heeft geen veld x. Typfout, of het verkeerde type?
- `Property 'x' is missing in type ... but required in type 'Y'`: je object mist een verplicht veld.
- `'x' is of type 'unknown'`: je type is nog `unknown`. TypeScript weet er dus niets van.
- `Unused '@ts-expect-error' directive`: zie hieronder.

### Wat doet `// @ts-expect-error`?

In de tests staat soms code die **fout hoort te zijn**, met `// @ts-expect-error` erboven. Die regel zegt: "hier verwacht ik een typefout". Geeft TypeScript daar géén fout, dan krijg je `Unused '@ts-expect-error' directive`. Dat betekent: **je type is te ruim**, het laat iets toe dat niet mag. De tekst achter `@ts-expect-error` zegt wat er niet mag.

Verander de tests niet: de fout zit altijd in jouw type.

### Zelf controleren buiten de tests

- **VS Code**: rode kronkels, en hover over een naam om het type te zien. Het paneel **Problems** (`Cmd+Shift+M`) toont alle fouten op een rij.
- **Terminal**: `pnpm exec tsc -p exercises/ts-types` controleert alle bestanden van deze cursus. Geen uitvoer = geen fouten.
- `pnpm check` doet hetzelfde voor je app in `src/`. Die gebruik je straks weer in je eigen project.

**Lees eerst** (voor de hele cursus):

- [TypeScript: Understanding Errors](https://www.typescriptlang.org/docs/handbook/2/understanding-errors.html)
- [Vitest: Testing Types](https://vitest.dev/guide/testing-types): hoe deze typetests werken

---

## Stap 1: object-types

- [ ] 1a `Movie`
- [ ] 1b `MediaType`
- [ ] 1c `MediaCard`

**Waarom:** een object-type beschrijft hoe je data eruitziet. Zodra `Movie` klopt, weet VS Code bij elke film welke velden er zijn, en ziet TypeScript het als je `movie.titel` typt in plaats van `movie.title`. In je app: `src/lib/types/tmdb/movie.ts` en `MediaItem` in `src/lib/types/media.ts`.

**Lees eerst:**

- [TypeScript: Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html): lees vooral _Object Types_, _Union Types_, _Type Aliases_ en _Literal Types_
- [TypeScript: Object Types, het stuk "Optional Properties"](https://www.typescriptlang.org/docs/handbook/2/objects.html#optional-properties)

**Hints:**

- 1a: hover in VS Code over `duneJson` in `data.ts`. Wat denkt TypeScript zelf dat het type is? Vergelijk dat met `oppenheimerJson`. Welk veld verschilt?
- 1a: `poster_path` is soms tekst en soms `null`. Hoe zeg je "dit **of** dat" in een type?
- 1b: is `string` hier goed genoeg? Kijk naar de test met `'film'`: waarom zou die moeten falen?
- 1c: wat is het verschil tussen een veld dat `undefined` mag zijn, en een veld dat je mag **weglaten**? Welke test laat dat verschil zien?

## Stap 2: functies typen

- [ ] 2a `formatTitle`
- [ ] 2b `ImageSize`
- [ ] 2c `imageUrl`
- [ ] 2d `MovieFormatter`
- [ ] 2e `formatAll`

**Waarom:** met types op je parameters en je return weet iedereen die je functie gebruikt (ook jij over een maand) wat erin moet en wat eruit komt. Je kunt ook het type van een **hele functie** een naam geven. Dat heb je nodig als je een functie als callback meegeeft. In je app: `imageUrl` in `src/lib/helpers/tmdb-images.ts`.

**Lees eerst:**

- [TypeScript: Everyday Types, het stuk "Functions"](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#functions)
- [TypeScript: More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html): lees _Function Type Expressions_ en _Optional Parameters_

**Hints:**

- 2a: wat gaat erin, en wat komt eruit? Kun je hier een type uit stap 1 hergebruiken? Hoe krijg je dat in dit bestand?
- 2c: wat komt eruit als `path` `null` is? Past dat in je return-type?
- 2c: een parameter met een standaardwaarde mag je weglaten bij het aanroepen. Waar zet je die standaardwaarde?
- 2d: een functietype lijkt op een arrow function, maar zonder body. Wat staat er na de `=>`?
- 2d: in de test staat `(movie) => ...` zonder type bij `movie`. Hoe weet TypeScript dan toch dat het een `Movie` is?
- 2e: heb je hier een eigen arrow function nodig, of kun je `format` direct doorgeven?

## Stap 3: types combineren

- [ ] 3a `MovieResult`
- [ ] 3b `SerieResult`
- [ ] 3c `PersonResult`
- [ ] 3d `SearchResult`
- [ ] 3e `getDisplayName`
- [ ] 3f `isMedia`

**Waarom:** de zoek-API van TMDB geeft films, series en personen door elkaar terug. Met `&` plak je een extra veld aan een bestaand type, met `|` zeg je "één van deze". Het veld `media_type` vertelt TypeScript welke van de drie je hebt: na een `if` op dat veld kent hij het precieze type. In je app: `src/lib/types/tmdb/search.ts` en de `.filter` in `src/routes/search/+page.server.ts`.

**Lees eerst:**

- [TypeScript: Object Types, het stuk "Intersection Types"](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [TypeScript: Narrowing, het stuk "Discriminated unions"](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions)
- [TypeScript: Narrowing, het stuk "Using type predicates"](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates) (voor 3f)

**Hints:**

- 3a: vergelijk met `MovieResult` in je eigen app. Waar komt `Movie` vandaan in dit bestand?
- 3d: één zoekresultaat is een film **of** een serie **of** een persoon. Welk teken hoort daarbij?
- 3e: welk `media_type` heeft een `title`? Wat hebben de andere twee gemeen?
- 3e: hover in VS Code over `result` vóór en ná je `if`. Wat verandert er?
- 3f: met `boolean` weet TypeScript na `.filter` alleen dat er iets weg is, niet **wat**. Hoe vertel je in het return-type wat er overblijft?

## Stap 4: generics

- [ ] 4a `PaginatedResponse<T>`
- [ ] 4b `firstItem`
- [ ] 4c `getResults`
- [ ] 4d `uniqueById`

**Waarom:** elke lijst van TMDB (populaire films, top-series, zoekresultaten) heeft dezelfde verpakking. Alleen wat er in `results` zit verschilt. Met een generic schrijf je de verpakking één keer, en vul je de inhoud later in: `PaginatedResponse<Movie>`, `PaginatedResponse<Serie>`. Een generieke functie onthoudt welk type erin ging, zodat er geen `unknown` uitkomt. In je app: `PaginatedResponse<T>` in `src/lib/types/tmdb/common.ts`, en `uniqueById` uit stap 6 van de arrays-cursus.

**Lees eerst:**

- [TypeScript: Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html): lees _Hello World of Generics_, _Generic Types_ en _Generic Constraints_

**Hints:**

- 4a: `T` is een soort parameter, maar dan voor een type. Waar zet je hem, en waar gebruik je hem?
- 4b: met `unknown` vergeet TypeScript wat erin ging. Hoe "onthoud" je het type van de items?
- 4b: wat geeft `[][0]` terug? Past dat in je return-type?
- 4c: hoeveel typeparameters heb je nodig? Waar komt `T` vandaan als je `getResults(page)` aanroept?
- 4d: als je `<T>` gebruikt, mag je dan `item.id` schrijven? Hoe vertel je TypeScript dat `T` in elk geval een `id` heeft?

## Stap 5: types tussen bestanden

- [ ] 5a `types/serie.ts`: `Serie` en `SerieResult`
- [ ] 5b `types/person.ts`: `PersonDetails`
- [ ] 5c `types/index.ts`: alles exporteren
- [ ] 5d `getCreditNames`

**Waarom:** dit is precies hoe je app in elkaar zit. Elk type heeft een eigen bestand in `src/lib/types/tmdb/`, en `index.ts` is het **loket**: de rest van je app importeert alleen daaruit. Bestanden **binnen** de map importeren elkaar rechtstreeks. Zo heb je één plek om alles te vinden, en voorkom je dat bestanden in een kringetje naar elkaar verwijzen via `index.ts`. In je app: `src/lib/types/tmdb/person.ts` (de acteurspagina) en `src/lib/types/tmdb/index.ts`.

**Lees eerst:**

- [TypeScript: Modules](https://www.typescriptlang.org/docs/handbook/2/modules.html): lees _ES Module Syntax_ en het stuk over `import type`
- [TypeScript 5.0: `export type *`](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html#support-for-export-type-)

**Hints:**

- 5a: `types/movie.ts` is al af. Wat moet je daarvan overnemen, en wat is anders bij een serie?
- 5a: wat gebeurt er met een type dat je **niet** exporteert, als een ander bestand het wil gebruiken?
- 5b: welke types heb je nodig uit andere bestanden in dezelfde map? Waarom importeer je die niet uit `./index.ts`?
- 5b: "een array van A of B". Waar komen de haakjes?
- 5c: kijk hoe `movie.ts` al geëxporteerd wordt. Hoe doe je dat voor de andere twee?
- 5c: zie je `has no exported member`? Lees welk type er mist, en volg het spoor: staat het in het bestand, staat er `export` voor, en komt het via `index.ts` naar buiten?
- 5d: dit is zoals je app types gebruikt: van buiten de map, via het loket. Welk importpad hoort daarbij?

## Stap 6: utility types

- [ ] 6a `MovieCardProps`
- [ ] 6b `MoviePreview`
- [ ] 6c `MovieUpdate`
- [ ] 6d `applyUpdate`

**Waarom:** vaak wil je een type dat **lijkt** op een bestaand type: alleen een paar velden voor een kaartje, alles behalve één veld, of alles optioneel voor een wijziging. Typ je die velden opnieuw, dan lopen ze uit de pas zodra `Movie` verandert. Met `Pick`, `Omit` en `Partial` maak je ze **uit** `Movie`. In je app: de `Props` van een component (bijv. `MediaCard.svelte`) hoeven niet een hele `Movie` te krijgen.

**Lees eerst:**

- [TypeScript: Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html): lees `Partial`, `Pick` en `Omit`
- [Svelte: TypeScript, het stuk "Typing $props"](https://svelte.dev/docs/svelte/typescript#Typing-$props)

**Hints:**

- 6a: `Pick` krijgt twee dingen tussen `< >`. Wat is het eerste, en hoe schrijf je "deze drie velden" als tweede?
- 6a: waarom past een hele `Movie` wel in `MovieCardProps` (test 2), maar een los object met `overview` niet (test 3)? Zoek op: _excess property checks_.
- 6b: `Omit` is het omgekeerde van `Pick`. Wanneer kies je welke?
- 6d: hoe maak je een nieuw object met alles van `movie`, en daar `update` overheen? Je kent dit uit stap 7 van de arrays-cursus.

## Stap 7: typefouten lezen

- [ ] 7a `getYear`
- [ ] 7b `getSerieName`
- [ ] 7c `getPosterUrl`
- [ ] 7d `toMediaItem`
- [ ] 7e `findMovieByParam`

**Waarom:** in deze stap schrijf je geen nieuwe code. De code in `07-fix-errors.ts` is al af, maar zit vol fouten die je in je eigen app ook tegenkomt. TypeScript wijst ze allemaal aan voordat je de code ooit draait. Je oefent hier het belangrijkste: **de melding lezen en snappen wat hij bedoelt**.

**Lees eerst:**

- [TypeScript: Understanding Errors](https://www.typescriptlang.org/docs/handbook/2/understanding-errors.html)
- [TypeScript: Narrowing, het stuk "Truthiness narrowing"](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#truthiness-narrowing) (voor `null`)

**Zo pak je het aan:**

1. Draai `pnpm exec tsc -p exercises/ts-types`, of kijk onderaan bij `pnpm exercises:types 07` naar de vijf **Unhandled Source Errors**.
2. Neem één fout. Ga naar het regelnummer. Zet de melding in je eigen woorden: wat geef je, en wat wordt er verwacht?
3. Hover in VS Code over de namen in die regel. Klopt het type dat je ziet met wat je dacht?
4. Los het op **in de functie**, niet in de types bovenaan. Geen `any`, `as` of `@ts-ignore`: die verstoppen de fout alleen.
5. Draai opnieuw. Eén fout minder? Door naar de volgende.

**Hints:**

- 7a: de melding noemt twee types. Welke van de twee is wat `slice` teruggeeft?
- 7b: welke velden heeft een `Serie` wél? Hover over `serie`.
- 7c: `movie.poster_path` is niet altijd een string. Wat moet er gebeuren als hij `null` is, en waar in de functie check je dat?
- 7d: de melding zegt precies welk veld er mist. Wat is de juiste waarde voor een film?
- 7e: in SvelteKit is `params.id` **altijd** tekst, ook als er een getal in de url staat. Waar ben je dit in je eigen app al tegengekomen?
- De gewone tests zijn hier ook rood. Vergelijk `Expected` en `Received`: TypeScript had al deze bugs gevonden voordat de code ooit draaide.

**7f:** draai `pnpm check` op je eigen app. Zie je fouten of waarschuwingen? Lees ze zoals je hier geleerd hebt, en leg eerst uit wat er mis is voordat je iets aanpast.

# Mini-cursus: SvelteKit-bouwstenen

Load-functies, `goto`, zoekparameters en timers voelen nieuw omdat ze in je draaiende app "vanzelf" gebeuren. Maar het zijn gewoon **functies**: iets erin, iets eruit. In deze cursus haal je ze uit de app en test je ze los, met een nep-`fetch` en nep-timers. Zo zie je precies wat er gebeurt.

## Zo werk je

1. Start de tests in een aparte terminal: `pnpm exercises:kit`. Ze blijven draaien en lopen opnieuw zodra je opslaat.
   Alleen één stap bekijken? `pnpm exercises:kit 03`.
2. Open het bestand van de stap (bijv. `03-load.ts`). Elke functie gooit nu `Nog niet gemaakt`: alle tests zijn **rood**.
3. Lees eerst de docs bij de stap. Vervang daarna de `throw` door je eigen code.
4. Rood? **Lees de foutmelding.** Vitest laat zien wat er verwacht werd (`Expected`) en wat jij teruggaf (`Received`). Zet eventueel een `console.log` in je functie. Pas daarna om een hint vragen.
5. Alles groen? Vink de stap af.

Type-fouten in je oefenbestanden zie je in VS Code, of met `pnpm exec tsc -p exercises/sveltekit`.

Kijk eerst even rond in:

- `data.ts`: de films en lijsten die de nep-TMDB teruggeeft, en `BASE_URL`.
- `test-helpers.ts`: de nep-`fetch`. Hoef je niet aan te passen, maar lees hem gerust: zo test je code die "internet nodig heeft" zonder internet.

---

## Stap 1: async/await en Promises

- [ ] 1a `wait`
- [ ] 1b `fetchJson`
- [ ] 1c `fetchTitles`

**Waarom:** elke load-functie in je app is `async` en elke `tmdbApi`-aanroep heeft een `await`. Een Promise is een belofte: "het antwoord komt later". `await` wacht op dat antwoord. In 1b bouw je een mini-versie van je eigen `tmdbApi` in `src/lib/server/tmdb.ts`.

**Lees eerst:**

- [javascript.info: Promise](https://javascript.info/promise-basics): wat `resolve` is
- [javascript.info: Async/await](https://javascript.info/async-await)
- [MDN: Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch): kijk naar "Checking response status" en "Reading the response body"
- [MDN: Response.ok](https://developer.mozilla.org/en-US/docs/Web/API/Response/ok)

**Hints:**

- 1a: `new Promise((resolve) => ...)`. Wanneer moet `resolve` aangeroepen worden? Wie kan dat voor je doen na een tijdje?
- 1b: de stub heeft nog geen `async`. Waar zet je dat bij een arrow function?
- 1b: `response.json()` geeft óók een Promise terug. Wat moet je daar dus voor zetten?
- 1b: wat doet je eigen `tmdbApi` als `response.ok` false is? Hier gooi je een gewone `Error` in plaats van SvelteKit's `error`. Daar kom je in stap 4 op terug.
- 1c: welk type geef je mee tussen de `<...>` van `fetchJson`? En welke array-methode zet films om naar titels?

## Stap 2: URL en zoekparameters

- [ ] 2a `getQuery`
- [ ] 2b `buildSearchHref`
- [ ] 2c `withPage`

**Waarom:** je zoekpagina leest `?q=...` uit de url, en je Header maakt die url zelf bij elke toetsaanslag. Een `URL` is gewoon een object met handige velden (`pathname`, `search`, `searchParams`). Snap je dat object, dan is stap 29 ineens veel minder magisch.

**Lees eerst:**

- [MDN: URL](https://developer.mozilla.org/en-US/docs/Web/API/URL): kijk naar `pathname`, `search` en `searchParams`
- [MDN: URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams): kijk naar `get`, `set`, `delete` en `toString`
- [MDN: Optional chaining (?.)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining) en [Nullish coalescing (??)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)

**Hints:**

- 2a: wat geeft `searchParams.get('q')` terug als er geen `q` is? Kun je daar `.trim()` op doen? Kijk hoe je eigen `search/+page.server.ts` dit oplost.
- 2b: begin met een guard clause voor het lege geval. Gebruik daarna `new URLSearchParams(...)`: welke vorm van argument accepteert die constructor?
- 2b: je Header gebruikt `encodeURIComponent`. Die maakt van een spatie `%20`, `URLSearchParams` maakt er `+` van. Beide werken. Welke test laat dat zien?
- 2c: de laatste test checkt dat je de originele `url` niet verandert. Hoe maak je een kopie van een `URL`?
- 2c: wat zit er in `url.search` als er geen enkele parameter is?

## Stap 3: een load-functie als gewone functie

- [ ] 3a `buildApiUrl`
- [ ] 3b `load`

**Waarom:** een load-functie is geen magie: SvelteKit roept hem aan met een **event**-object (met o.a. `url`, `params` en `fetch`) en wat jij teruggeeft wordt `data` in je `+page.svelte`. Hier roep jij hem zelf aan, net als SvelteKit. 3b is je eigen `search/+page.server.ts`, maar dan testbaar.

**Lees eerst:**

- [SvelteKit: Loading data](https://svelte.dev/docs/kit/load): het eerste stuk, en "Page data"
- [SvelteKit: Using URL data](https://svelte.dev/docs/kit/load#Using-URL-data): waar `url` vandaan komt
- [SvelteKit: Making fetch requests](https://svelte.dev/docs/kit/load#Making-fetch-requests): waarom het event een eigen `fetch` heeft

**Hints:**

- 3a: vergelijk met de `for...of`-loop in je `tmdbApi`. Welke methode van `searchParams` zet een waarde? Hoe krijg je een `URL` weer als string?
- 3b: je kunt het event al destructuren in de parameter. Hoe ziet dat eruit voor `url` en `fetch`?
- 3b: welke functie uit stap 2 geeft je de zoekterm? En welke uit stap 1 doet de fetch plus de check op `ok`?
- 3b: de test "fetch wordt niet aangeroepen" faalt? Waar in je functie staat je guard clause: vóór of na de fetch?
- Denkvraag: in de test geef jij een nep-`fetch` mee. Waarom is het handig dat `load` zijn `fetch` uit het event haalt in plaats van de globale `fetch` te gebruiken?

## Stap 4: fouten in load

- [ ] 4a `loadMovie`
- [ ] 4b `getErrorStatus`

**Waarom:** als een film niet bestaat, wil je een nette 404-pagina en geen kapotte pagina. Dat doe je met `error(...)` van SvelteKit: die **gooit** iets, en SvelteKit vangt het op en toont je `+error.svelte` met de juiste `status`. In je app zit dit in `tmdbApi`. Hier zie je wat er precies gegooid wordt.

**Lees eerst:**

- [SvelteKit: Errors, het stuk "Expected errors"](https://svelte.dev/docs/kit/errors#Expected-errors)
- [SvelteKit: +error](https://svelte.dev/docs/kit/routing#error): en kijk daarna naar je eigen `src/routes/+error.svelte`
- [SvelteKit: error en isHttpError](https://svelte.dev/docs/kit/@sveltejs-kit#error)
- [MDN: try...catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch)

**Hints:**

- 4a: kun je hier `fetchJson` uit stap 1 gebruiken? Welke informatie heb je nodig die `fetchJson` weggooit?
- 4a: hoe bouw je de url met `params.id` erin? Welke functie uit stap 3 helpt?
- 4a: na `error(...)` hoef je geen `return` meer te schrijven. Waarom niet?
- 4b: `error(...)` gooit geen gewone `Error`. Wat voor iets gooit hij wel? Er is al een functie geïmporteerd die dat voor je checkt.
- Denkvraag: waarom gooit `tmdbApi` in je app gewoon `response.status` door, terwijl deze oefening alles behalve 404 een 500 maakt? Wat ziet je bezoeker bij een 401 (verkeerde API-sleutel)?

## Stap 5: parallel laden

- [ ] 5a `loadHomeOneByOne`
- [ ] 5b `loadHome`

**Waarom:** je homepage haalt vier lijsten op met `Promise.all`. Waarom eigenlijk? In 5a doe je het eerst "gewoon", één `await` na de andere. Elke nep-fetch duurt 100 ms. De test laat zien hoe lang dat in totaal duurt. In 5b doe je het met `Promise.all` en zie je het verschil.

**Lees eerst:**

- [MDN: Promise.all](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)
- [javascript.info: Promise API, het stuk "Promise.all"](https://javascript.info/promise-api#promise-all)
- [MDN: Destructuring, het stuk "Array destructuring"](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring#array_destructuring)

**Hints:**

- 5a: welke functies uit eerdere stappen maken één lijst ophalen kort? Elke regel is dan één `await`.
- 5b: wat geef je aan `Promise.all`: Promises, of al de uitkomsten? Waar staat dus de `await`?
- 5b: wat geeft `Promise.all` terug, en in welke volgorde? Kijk hoe je eigen `src/routes/+page.server.ts` de uitkomst uit elkaar haalt.
- Denkvraag: na hoeveel ms is 5a klaar, en na hoeveel 5b? Wat betekent dat voor je homepage met vier lijsten?
- Denkvraag: wanneer moet je juist **wel** wachten? (Tip: in `getGenreRows` heb je eerst de genres nodig.)

## Stap 6: timers

- [ ] 6a `debounce`
- [ ] 6b `createDelayedFlag`

**Waarom:** dit is stap 23. `setTimeout` plant iets voor later en geeft een **id** terug. Met `clearTimeout(id)` annuleer je die planning. Meer is het niet. Je Header gebruikt dit om niet bij elke toets te zoeken (`debounce`), je NavigationLoader om de spinner pas na 200 ms te tonen. In de tests is de tijd nep (`vi.useFakeTimers`): de test spoelt de klok zelf vooruit.

**Lees eerst:**

- [javascript.info: setTimeout en setInterval](https://javascript.info/settimeout-setinterval): kijk naar "Canceling with clearTimeout"
- [MDN: clearTimeout](https://developer.mozilla.org/en-US/docs/Web/API/Window/clearTimeout)
- [MDN: Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures): een functie die een variabele van "buiten" onthoudt
- [MDN: getter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get): voor `visible` in 6b
- [Vitest: vi.useFakeTimers](https://vitest.dev/api/vi.html#vi-usefaketimers): hoe de tests met tijd spelen

**Hints:**

- 6a: `debounce` geeft een **functie** terug. Waar bewaar je het id van de timer, zodat die teruggegeven functie het de volgende keer nog kent?
- 6a: lees de test "snel achter elkaar typen" stap voor stap mee. Wat moet er bij de tweede aanroep met de eerste timer gebeuren?
- 6a: vergelijk met `src/lib/helpers/debounce.ts`. Waar staat daar de `timeout`-variabele? Wat gaat er mis als twee componenten die debounce tegelijk gebruiken? (De test "elke debounced functie heeft een eigen timer".)
- 6b: je hebt twee dingen te onthouden: of de vlag zichtbaar is, en het id van de timer. Waar maak je die variabelen aan?
- 6b: `visible` moet altijd de **actuele** waarde geven, ook later. Waarom werkt `visible: isVisible` in het object dan niet, en een getter wel?
- 6b: test "twee keer start" rood? Wat moet `start` eerst opruimen voordat hij een nieuwe timer zet?
- Denkvraag: in je NavigationLoader staat `clearTimeout` in de functie die `$effect` teruggeeft. Welke van jouw twee functies (`start` of `stop`) lijkt daar het meest op?

## Stap 7: navigeren in de app

- [ ] 7a Docs lezen en je Header begrijpen
- [ ] 7b Je Header vergelijken met `buildSearchHref`
- [ ] 7c Denkvragen beantwoorden

Deze stap heeft **geen tests**: `goto` en `resolve` werken alleen in een draaiende app. Je gebruikt wat je in stap 2 en 6 hebt geleerd om je eigen Header te lezen.

**Waarom:** `goto(href, opties)` is een link-klik vanuit code. Je Header doet dat bij elke (gedebouncete) toetsaanslag: `resolve(...)` maakt de href, `debounce` wacht, `goto` navigeert, en dan draait je `load` uit stap 3 opnieuw met de nieuwe `url`.

**Lees eerst:**

- [SvelteKit: goto](https://svelte.dev/docs/kit/$app-navigation#goto): kijk vooral naar de opties `replace` en `reset`
- [SvelteKit: resolve](https://svelte.dev/docs/kit/$app-paths#resolve)
- [MDN: History API](https://developer.mozilla.org/en-US/docs/Web/API/History_API): wat de terug-knop met de geschiedenis doet

Let op: in oudere voorbeelden (en oudere docs) zie je `replaceState`, `keepFocus` en `noScroll`. In SvelteKit 3 heten die `replace` en `reset`. Twijfel je? Kijk wat VS Code voorstelt als je in de opties van `goto` typt.

**7a:** open `src/lib/components/Header/Header.svelte` en zoek de functie `search`. Beschrijf in je eigen woorden, regel voor regel, wat er gebeurt als je "dune" typt.

**7b:** vergelijk `search` met je `buildSearchHref` uit stap 2. Welke variabele geeft de Header aan `encodeURIComponent`: de getrimde of de originele? Wat komt er in de url als je `"dune  "` typt? Zou je `buildSearchHref` hier kunnen gebruiken?

**7c, denkvragen:**

- Wat doet `replace: true` met de terug-knop? Typ "dune" letter voor letter: hoeveel keer moet je op terug drukken met en zonder `replace`?
- Waarom staat er `replace: page.url.pathname === '/search'` en niet gewoon `replace: true`? Wat gebeurt er als je vanaf de homepage begint te typen?
- Wat zou er met de focus in je zoekveld gebeuren tijdens het typen als `reset` op `true` stond (de standaard)?
- Waarom gebruik je `resolve(...)` in plaats van gewoon een string als `'/search'`?

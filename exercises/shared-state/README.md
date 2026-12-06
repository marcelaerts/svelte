# Mini-cursus: classes, gedeelde state en helpers

Stap 30 (gedeelde state) en stap 32 (de localStorage-helper) waren lastig: je bouwde iets abstracts zonder voorbeeld, en je kon het niet los testen. Deze cursus doet het andersom: **eerst concreet en werkend, daarna pas algemeen maken.** Elke stap heeft tests, zodat je precies ziet of het werkt.

## Wat ga je bouwen?

Stap voor stap bouw je `myList` uit je app (`src/lib/state/my-list.svelte.ts`) opnieuw op, in kleine stukjes:

1. Een simpele klasse `Counter`: wat zijn een klasse, `this` en `new`?
2. Een kijklijst `WatchList` als gewone klasse, zonder Svelte.
3. Diezelfde lijst reactief maken met `$state`, zodat je pagina meteen meeverandert.
4. Eén lijst delen tussen twee "pagina's". Zo werkt `myList` op je detailpagina én op de pagina Mijn lijst.
5. De lijst bewaren in localStorage, eerst **alleen voor deze ene lijst**.
6. Pas dan: een algemene helper `createStorage` die voor elke key en elk soort data werkt.
7. Alles samen: een reactieve lijst die zichzelf bewaart. Daarna vergelijk je met je eigen `myList`.

## Zo werk je

1. Start de tests in een aparte terminal: `pnpm exercises:state`. Ze blijven draaien en lopen opnieuw zodra je opslaat.
   Alleen één stap bekijken? `pnpm exercises:state 03`.
2. Open het bestand van de stap (bijv. `03-reactive-watch-list.svelte.ts`). Elke methode gooit nu `Nog niet gemaakt`: alle tests zijn **rood**.
3. Lees eerst de docs bij de stap. Vervang daarna de `throw` door je eigen code.
4. Rood? **Lees de foutmelding.** Vitest laat zien wat er verwacht werd (`Expected`) en wat jij teruggaf (`Received`). Zet eventueel een `console.log` in je code. Pas daarna om een hint vragen.
5. Alles groen? Vink de stap af.

Type-fouten in je oefenbestanden zie je in VS Code, of met `pnpm exec tsc -p exercises/shared-state`.

In `data.ts` staan drie lijst-items: `dune`, `wicked` en `theLastOfUs`. Kijk goed naar de ids: dat is geen toeval.

Bestanden die je **niet** hoeft aan te passen: `data.ts`, `fake-local-storage.ts`, `04-page-a.ts`, `04-page-b.ts`, `vitest.config.ts` en `svelte-client-environment.ts`. Lezen mag wel.

---

## Stap 1: een klasse

- [ ] 1a `increment`
- [ ] 1b `decrement`
- [ ] 1c `reset`

**Waarom:** `myList` is een instantie van een klasse. Een klasse is een bouwtekening: velden (de data) en methodes (wat je ermee kunt doen). Met `new` maak je er een echt object van. Hier oefen je dat met een teller, zonder films en zonder Svelte.

**Lees eerst:**

- [javascript.info: Class basic syntax](https://javascript.info/class): lees tot en met "Getters/setters"
- [MDN: Public class fields](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Public_class_fields): wat `count = 0` bovenin de klasse doet
- [MDN: this](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this): lees het stuk "Class context"

**Hints:**

- Hoe bereik je binnen een methode het veld `count` van **deze** teller?
- 1b: dit is een mooie plek voor een guard clause. Wanneer moet je meteen stoppen?
- De laatste test maakt twee tellers. Waarom tellen ze niet samen op? Wat zou er gebeuren als `count` een gewone `let` bovenin het bestand was, buiten de klasse?

## Stap 2: een lijst als klasse, zonder Svelte

- [ ] 2a `isSameItem`
- [ ] 2b `count`
- [ ] 2c `has`
- [ ] 2d `add`
- [ ] 2e `remove`
- [ ] 2f `toggle`

**Waarom:** dit is het hart van `myList`: een lijst met items en vier korte methodes. Zonder Svelte kun je eerst rustig zien of de logica klopt. Reactief maken komt in stap 3.

**Lees eerst:**

- [MDN: getter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get): voor `count`
- [MDN: Array.prototype.some](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some)
- [MDN: Array.prototype.filter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)

**Hints:**

- 2a: waarom is het id alleen niet genoeg? Kijk naar `dune` en `theLastOfUs` in `data.ts`.
- 2c: je hebt in 2a al een functie gemaakt die twee items vergelijkt. Waarom werkt `this.items.includes(item)` niet met een kopie?
- 2d: welke methode die je net hebt gemaakt helpt om dubbel toevoegen te voorkomen?
- 2f: heb je hier nog nieuwe logica nodig, of alleen methodes die al bestaan?

## Stap 3: reactief maken met `$state`

- [ ] 3a methodes overnemen uit stap 2
- [ ] 3b `items` reactief maken

**Waarom:** je klasse uit stap 2 werkt, maar een component merkt niets als de lijst verandert. De knop "+ Mijn lijst" zou dan blijven staan. Met `$state` op het veld weet Svelte wanneer alles wat `items` leest opnieuw moet.

**Lees eerst:**

- [Svelte: .svelte.js and .svelte.ts files](https://svelte.dev/docs/svelte/svelte-js-files): waarom het bestand zo heet
- [Svelte: $state, het stuk "Classes"](https://svelte.dev/docs/svelte/$state#Classes)
- [Svelte: $effect](https://svelte.dev/docs/svelte/$effect): wat een effect is, en het stuk over `$effect.root`
- [Svelte: Testing, het stuk "Using runes inside your test files"](https://svelte.dev/docs/svelte/testing)

**Zo test je reactiviteit:** open `03-reactive-watch-list.svelte.test.ts` en lees de functie `watch` bovenin. Die doet wat een component doet: hij leest iets uit je lijst in een `$effect` en schrijft elke nieuwe waarde op in `log`. Klopt `log` niet, dan merkt een component het ook niet.

**Hints:**

- 3a: mag je hier gewoon kopiëren uit stap 2? Ja. `isSameItem` is al voor je geïmporteerd.
- 3b: doe eerst 3a en kijk naar de rode tests van 3b. Wat staat er bij `Received`? Wat betekent het dat er maar één waarde in `log` staat?
- 3b: verandert er iets aan je methodes als `items` reactief is? Werkt `push` nog? En `filter`?

## Stap 4: één gedeelde lijst

- [ ] 4a `sharedList`

**Waarom:** in je app gebruiken de detailpagina, de kaarten en de pagina Mijn lijst allemaal `myList`. Ze zien dezelfde films omdat ze **dezelfde instantie** importeren. In deze stap zie je waarom dat zo werkt. `04-page-a.ts` en `04-page-b.ts` spelen twee pagina's.

**Lees eerst:**

- [javascript.info: Modules, het stuk "A module code is evaluated only the first time when imported"](https://javascript.info/modules-intro#a-module-code-is-evaluated-only-the-first-time-when-imported)
- [Svelte: $state, het stuk "Passing state across modules"](https://svelte.dev/docs/svelte/$state#Passing-state-across-modules)
- [SvelteKit: State management, het stuk "Avoid shared state on the server"](https://svelte.dev/docs/kit/state-management#Avoid-shared-state-on-the-server): goed om te weten, je hoeft het nog niet op te lossen

**Hints:**

- Hoeveel keer wordt de regel met `new` uitgevoerd als twee bestanden hetzelfde bestand importeren?
- Kijk naar de laatste test. Waarom ziet `otherList` niets? Wat zou er gebeuren als `04-page-a.ts` en `04-page-b.ts` elk hun eigen `new WatchList()` maakten?
- Waarom exporteer je een instantie, en niet een losse `let items = $state([])` die je opnieuw toewijst? Lees het stuk in de Svelte-docs nog eens.

## Stap 5: bewaren in localStorage, eerst concreet

- [ ] 5a `saveWatchList`
- [ ] 5b `loadWatchList`

**Waarom:** na een refresh is je lijst weg, want de klasse leeft alleen in het geheugen. localStorage onthoudt het in de browser. Je maakt het eerst voor **deze ene lijst**, met één vaste key, zodat je alleen hoeft na te denken over hoe localStorage werkt.

**Server of browser?** Je SvelteKit-app draait twee keer: eerst op de server (die maakt de HTML, dat heet SSR), daarna in de browser. localStorage bestaat alleen in de browser. Gebruik je het op de server, dan crasht je pagina. In je app check je dat met `browser` uit `$app/env`. Hier draait geen SvelteKit, dus check je zelf of `localStorage` bestaat. Het idee is hetzelfde.

**Zo testen de tests localStorage:** in Vitest is er geen browser. Daarom zet de test met `vi.stubGlobal` een nep-localStorage neer (zie `fake-local-storage.ts`). Met `pretendServer()` haalt de test hem weer weg: dan doet de test alsof je code op de server draait.

**Lees eerst:**

- [MDN: Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [MDN: JSON.stringify](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify) en [JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)
- [MDN: try...catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch)
- [MDN: typeof](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof): lees "Interaction with undeclared and uninitialized variables"
- [MDN: Array.isArray](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray)
- [SvelteKit: Glossary, SSR](https://svelte.dev/docs/kit/glossary#SSR)
- [Vitest: vi.stubGlobal](https://vitest.dev/api/vi.html#vi-stubglobal): alleen om de tests te snappen

**Hints:**

- localStorage kan alleen tekst bewaren. Wat moet je dus met een array doen voor je hem bewaart, en na het ophalen?
- 5b: schrijf de vier gevallen uit de comment eerst op als vier guard clauses. Welke moet als eerste? Wat gebeurt er als je `localStorage.getItem` aanroept terwijl localStorage niet bestaat?
- 5b: wat geeft `getItem` terug als er niets onder die key staat?
- 5b: wat doet `JSON.parse('[{')`? Probeer het in de browserconsole.
- 5b: `JSON.parse('"dune"')` werkt prima, maar is het een lijst?

## Stap 6: pas nu algemeen maken

- [ ] 6a `save`
- [ ] 6b `load`

**Waarom:** je app bewaart misschien straks meer dan je lijst: het volume, recente zoekopdrachten. Je wilt de code uit stap 5 niet voor elke key kopiëren. Daarom maak je er één helper van, zoals `getFromStorage` en `saveToStorage` in `src/lib/helpers/local-storage.ts`. Hier geeft `createStorage` beide functies samen terug.

**Zo maak je iets algemeen:** leg je code uit stap 5 naast de comment in `06-create-storage.ts`.

- Wat is **hetzelfde** voor elke key? Dat blijft code in de helper.
- Wat is **anders** per gebruik? In stap 5 stond er een vaste key en een vaste lege array. Precies die dingen worden nu parameters: `key` en `fallback`.
- Wat past **niet** meer in de helper? De check of het een array is: de helper weet niet wat voor data jij bewaart. Die check komt terug in stap 7.

**Lees eerst:**

- [TypeScript: Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html): lees tot en met "Working with Generic Type Variables"
- [MDN: Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures): hoe `load` en `save` de `key` onthouden

**Hints:**

- `createStorage` gooit nu zelf een fout. Wat moet hij teruggeven? Kijk naar het type `StorageHelper<T>`.
- `load` en `save` krijgen geen `key` mee als parameter. Waar halen ze die dan vandaan?
- Kijk naar de laatste test: wanneer controleer je of localStorage bestaat? Bij het maken van de helper, of pas als `load` of `save` wordt aangeroepen? Waarom maakt dat uit?
- Werkt je helper voor een getal, een array én een object? Moet je daarvoor iets extra's doen?

## Stap 7: alles samen

- [ ] 7a `loadItems`
- [ ] 7b `items` reactief en gevuld uit localStorage
- [ ] 7c opslaan in `add` en `remove`
- [ ] 7d vergelijken met je eigen `myList`

**Waarom:** nu heb je alle stukjes: een reactieve lijst (stap 3) en een helper die bewaart (stap 6). Samen zijn ze `myList` uit je app.

**Lees eerst:**

- [Svelte: $state, het stuk "Classes"](https://svelte.dev/docs/svelte/$state#Classes): kijk naar hoe een veld een beginwaarde krijgt
- [Svelte: When not to use $effect](https://svelte.dev/docs/svelte/$effect#When-not-to-use-$effect)

**Hints:**

- 7a: waar maak je de `createStorage`-helper aan: in `loadItems`, of één keer bovenin het bestand? Wat is het verschil?
- 7a: welke check uit stap 5 paste niet in de helper uit stap 6? Hier hoort hij wel.
- 7b: wanneer wordt de beginwaarde van een veld uitgerekend? Bij het laden van het bestand, of bij `new StoredWatchList()`? Kijk naar de test "na herladen van de pagina".
- 7c: welke methodes veranderen de lijst? Moet `toggle` ook zelf opslaan?
- 7c: je zou ook een `$effect` kunnen gebruiken om op te slaan. Waarom is opslaan in de methodes hier simpeler?

**7d:** open `src/lib/state/my-list.svelte.ts` en leg hem naast je `07-stored-watch-list.svelte.ts`. Noem **twee verschillen**. Is jouw nieuwe versie op die punten beter, slechter of gewoon anders? Leg uit waarom, en pas daarna pas iets aan in je app.

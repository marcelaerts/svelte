# Mini-cursus: debuggen en zelf controleren

Deze cursus is anders dan de vorige: de code is **al geschreven**. In elke functie zit precies **één bug**, net als die in je eigen app kunnen zitten. De tests kloppen wel. Jouw taak: uitzoeken **waarom** een test faalt, en dan pas de fout herstellen.

Het doel is niet "snel groen", maar een vaste werkwijze. Daarmee los je het meeste zelf op, en als je toch hulp vraagt, kun je precies vertellen wat er aan de hand is.

## De vaste werkwijze

Doorloop deze vijf stappen **voordat** je om een review of hint vraagt:

1. **Lees de foutmelding.** Welke test faalt? Wat is `Expected`, wat is `Received`? Op welke regel?
2. **Maak het klein.** Welke test faalt precies, en welke juist niet? Kun je het probleem met één film of één waarde laten zien?
3. **Kijk wat er écht gebeurt.** Zet een `console.log` of een breakpoint. Raad niet: kijk.
4. **Formuleer een vermoeden en test het.** "Ik denk dat `x` hier een string is in plaats van een getal." Klopt dat? Pas dan iets aan.
5. **Pas dan vragen.** Vertel erbij wat je al geprobeerd hebt en wat je zag.

Blind iets veranderen en opnieuw draaien is géén stap. Als je merkt dat je dat doet: terug naar stap 1.

## Zo werk je

1. Start de tests in een aparte terminal: `pnpm exercises:debug`. Ze blijven draaien en lopen opnieuw zodra je opslaat.
   Alleen één stap bekijken? `pnpm exercises:debug 03`.
2. Open het bestand van de stap (bijv. `03-mutation.ts`). Het commentaar boven elke functie zegt wat de functie **zou moeten** doen.
3. Lees eerst de docs bij de stap. Volg daarna de vaste werkwijze.
4. Herstel alleen de bug. De rest van de functie mag blijven zoals hij is.
5. Alles groen? Schrijf in één zin op wat de bug was, en vink de stap af.

In `data.ts` staan de films, series, genres en credits. Kijk daar eerst even rond: je moet weten welke velden er zijn.

---

## Stap 1: lees de testoutput

- [x] 1a `getHighlyRated`
- [x] 1b `getAverageScore`
- [x] 1c `formatRuntime`

**Waarom:** de foutmelding vertelt je meestal al bijna alles. Vitest laat zien welke test faalde, wat er verwacht werd (`Expected`), wat de functie teruggaf (`Received`) en op welke regel. Wie dat goed leest, hoeft veel minder te gokken.

**Lees eerst:**

- [Vitest: expect](https://vitest.dev/api/expect.html): kijk naar `toBe`, `toEqual` en `toBeCloseTo`
- [Vitest: Filtering](https://vitest.dev/guide/filtering.html): één bestand of één test draaien

**Hints:**

- Begin bij de **onderste** regel van de output: hoeveel tests falen er, en in welke bestanden?
- Bij `toEqual` met arrays toont Vitest een diff: regels met `-` verwachtte de test, regels met `+` kreeg hij. Wat ontbreekt er in 1a?
- 1a: één test is groen, de andere rood. Wat is er anders aan de rode test?
- 1b: hoe ver ligt `Received` van `Expected` af? Wat zegt dat over de getallen die bij elkaar worden opgeteld?
- 1c: 125 minuten gaat goed, 166 en 90 niet. Reken zelf op papier wat er gebeurt met 166.

## Stap 2: `console.log`

- [x] 2a `getMoviesWithGenre`
- [x] 2b `getTotalRuntime`
- [x] 2c `searchMovies`

**Waarom:** soms zegt de foutmelding alleen dát het fout is (`[]` in plaats van twee films), maar niet waarom. Dan kijk je naar de waarden **onderweg**. Vitest toont je `console.log` gewoon in de testoutput, boven de test die hem aanriep.

**Lees eerst:**

- [MDN: console.log()](https://developer.mozilla.org/en-US/docs/Web/API/console/log_static)
- [MDN: Array.prototype.forEach, het stuk "Description"](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach#description): wat `forEach` teruggeeft

**Zo log je handig:**

- Log met accolades: `console.log({ total })` laat ook de **naam** zien, dus `{ total: 160 }` in plaats van een los getal.
- Waar zet je de log? Op de plek waar je je afvraagt: "wat is deze waarde nu?" In een callback of loop log je elke ronde.
- Te veel output? Draai alleen deze stap (`pnpm exercises:debug 02`), of zet tijdelijk `.only` achter een test: `it.only(...)`.
- Haal je logs weg als de test groen is.

**Hints:**

- 2a: wat geeft de callback van `filter` terug? Log dat. En van wie is die `return true` eigenlijk?
- 2b: log `total` in elke ronde van de loop. Wat verwacht je na de tweede film, en wat zie je?
- 2c: log beide variabelen aan het begin van de functie. Welke van de twee wordt er gebruikt bij het zoeken?

## Stap 3: muteren

- [x] 3a `sortByRating`
- [x] 3b `addToList`
- [x] 3c `getNewestFirst`

**Waarom:** sommige array-methodes veranderen de originele array. In Svelte is dat gevaarlijk: een andere component gebruikt dezelfde lijst en ziet ineens een andere volgorde, of `$state` merkt de wijziging niet op. De uitkomst lijkt goed, maar er gaat iets anders stuk.

**Lees eerst:**

- [MDN: Array.prototype.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort): lees de eerste alinea heel precies
- [MDN: Array.prototype.toSorted](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted)
- [MDN: Array, het stuk "Copying methods and mutating methods"](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array#copying_methods_and_mutating_methods): een handige tabel

**Hints:**

- In elke functie is de "uitkomst"-test groen. Welke test is rood, en wat controleert die?
- Log de originele lijst vóór en ná het aanroepen van de functie. Wat zie je?
- Kijk in de tabel op MDN: in welke kolom staat de methode die hier gebruikt wordt?

## Stap 4: strings en getallen

- [x] 4a `getTopRating`
- [x] 4b `getNextPageUrl`
- [x] 4c `findById`

**Waarom:** alles wat uit een URL, een formulier of `localStorage` komt, is een **string**. Ook als het eruitziet als een getal. `'10'` en `10` lijken in een log op elkaar, maar gedragen zich heel anders.

**Lees eerst:**

- [javascript.info: Type Conversions](https://javascript.info/type-conversions)
- [MDN: Strict equality (===)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality)
- [MDN: typeof](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof)

**Hints:**

- Log met `typeof` erbij: `console.log({ id, type: typeof id })`. Wat is het type echt?
- 4a: hoe zet `toSorted()` zonder vergelijkfunctie dingen op volgorde? Probeer `['7', '10', '9'].toSorted()` eens los.
- 4b: wat is `'9' + 1`? Probeer het in de console van je browser.
- 4c: is `103 === '103'` waar? Waarom slaagt de test met een getal wel?

## Stap 5: async

- [x] 5a `getMovie`
- [x] 5b `getMovies`
- [x] 5c `getTrending`

**Waarom:** bij `fetch` gaat het vaak mis op plekken die je niet ziet: een 404 die gewoon doorloopt, of code die niet wacht. De tests gebruiken een nep-`fetch` (bovenaan het testbestand), zodat ze niet echt naar TMDB gaan. Lees die eerst: wat geeft hij terug bij een onbekende film?

**Lees eerst:**

- [javascript.info: Async/await](https://javascript.info/async-await)
- [MDN: Using the Fetch API, het stuk "Checking response status"](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch#checking_response_status)
- [MDN: Array.prototype.forEach](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach): zoek op de pagina naar "async"
- [MDN: await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await)

**Hints:**

- 5a: `Received` is geen `null`, maar een object. Herken je dat object uit de nep-fetch? Welke eigenschap van `response` vertelt of het gelukt is?
- 5b: log `result` vlak voor de `return`, en log ook iets ín de callback. In welke volgorde verschijnen de logs?
- 5c: de test met de goede fetch slaagt. Bij de andere twee: komt de code ooit in de `catch`? Zet er een log in.
- 5c: wat geeft `loadResults(...)` terug op het moment van de `return`: de films, of iets anders? Wanneer is het pas klaar?

## Stap 6: typefouten lezen

- [x] 6a `getPosterUrl`
- [x] 6b `getSerieLabel`
- [x] 6c `getReleaseYear`
- [x] 6d `getGenreName`
- [x] 6e `toMediaItem`

**Waarom:** TypeScript vindt veel bugs al **voordat** je de code draait. In deze stap laat Vitest TypeScript meekijken: een typefout maakt de run rood (`Unhandled Source Error` met `TypeCheckError`). Je ziet de fouten ook in VS Code (rode kronkels) of met `pnpm exec tsc -p exercises/debugging`.

**Lees eerst:**

- [TypeScript Handbook: Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [TypeScript Handbook: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html): hoe je `null` en `undefined` eruit haalt
- [MDN: Optional chaining (?.)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)

**Zo lees je een typefout:**

- `Type 'X' is not assignable to type 'Y'`: je geeft `X`, maar er werd `Y` verwacht. Zoek uit **waar** `Y` vandaan komt: een return-type, een parameter of een type als `MediaItem`.
- Er staat vaak een tweede, ingesprongen regel onder. Die vertelt het precieze stukje dat niet past.
- `Property 'a' does not exist on type 'B'`: kijk in het type `B` (in `data.ts`) welke velden er wél zijn.
- `possibly 'undefined'`: TypeScript weet dat de waarde soms ontbreekt. Wat moet er dan gebeuren?
- In VS Code: houd je muis op het rode stuk, en op variabelen, om hun type te zien.

**Hints:**

- Los ze één voor één op, van boven naar beneden. Na elke fix: is er één fout minder?
- 6a: welke films in `data.ts` hebben geen poster? Wat zegt het commentaar dat er dan moet gebeuren?
- 6b: hoe heet het naam-veld van een serie in TMDB? En van een film?
- 6c: wat geeft `slice` terug? Wat belooft de functie terug te geven?
- 6d: wat geeft `find` terug als er niets gevonden wordt?
- 6e: vergelijk het object veld voor veld met het type `MediaItem`.

## Stap 7: breakpoints

- [x] 7a `uniqueById`
- [x] 7b `getPage`

**Waarom:** met een breakpoint zet je de code **stil** op één regel. Je ziet dan alle variabelen tegelijk en loopt regel voor regel verder. Handig bij loops en callbacks, waar je anders tientallen logs nodig hebt.

**Lees eerst:**

- [VS Code: JavaScript Debug Terminal](https://code.visualstudio.com/docs/nodejs/nodejs-debugging#_javascript-debug-terminal)
- [VS Code: Debug actions](https://code.visualstudio.com/docs/debugtest/debugging#_debug-actions): wat Step Over, Step Into en Continue doen
- [Vitest: Debugging](https://vitest.dev/guide/debugging.html)
- [MDN: debugger](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger)

**Zo debug je een test in VS Code:**

1. Stop `pnpm exercises:debug` in je gewone terminal (`Ctrl+C`).
2. Open de Command Palette (`Cmd+Shift+P`) en kies **Debug: JavaScript Debug Terminal**.
3. Draai in die nieuwe terminal: `pnpm exercises:debug 07`.
4. Klik in `07-breakpoints.ts` links naast een regelnummer: er verschijnt een rode stip. Dat is je breakpoint.
5. Sla het bestand op. De tests lopen opnieuw en VS Code stopt op jouw regel.
6. Kijk links in het paneel **Variables**, of houd je muis op een variabele. In de **Debug Console** kun je zelf code typen, bijv. `seen.has(1)`.
7. Druk op **Step Over** (`F10`) om één regel verder te gaan, en op **Continue** (`F5`) om door te lopen tot het volgende breakpoint.

Lukt klikken niet? Zet `debugger;` als losse regel in je code. In de JavaScript Debug Terminal stopt de code daar vanzelf. Haal hem daarna weer weg.

**Hints:**

- 7a: zet een breakpoint op de eerste regel in de callback. Wat zit er in `seen` vóór die regel, en wat erna? En op het moment van de `return`?
- 7b: pauzeer bij `start` voor de test "pagina 1". Welke index verwacht je voor de eerste film op pagina 1?
- 7b: de test "pagina 4 is leeg" is groen. Betekent dat dat de functie daar goed werkt?

## Stap 8: toepassen in je eigen app

- [ ] 8a Eén bug of warning uit je eigen app

Kies iets uit `src/` dat niet werkt zoals je wilt, of een warning in de terminal of browserconsole. Schrijf de vijf stappen van de vaste werkwijze voor dat probleem op:

1. Wat zegt de foutmelding precies?
2. Wanneer gebeurt het wel, en wanneer niet?
3. Wat zag je met een log of breakpoint? (In de browser kan dat ook: [Chrome DevTools: JavaScript debuggen](https://developer.chrome.com/docs/devtools/javascript).)
4. Wat was je vermoeden, en klopte het?
5. Wat was de oplossing, of wat ga je vragen?

Vraag pas daarna om een review, en stuur je vijf antwoorden mee.

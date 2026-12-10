# Mini-cursus: arrays en callbacks in JavaScript

In je Netflix-app kom je steeds dezelfde bouwstenen tegen: `map`, `filter`, `find`, `some`, `toSorted`, `Set`, destructuring en spread. Deze cursus oefent ze **los van Svelte**, met filmdata die je al kent.

## Zo werk je

1. Start de tests in een aparte terminal: `pnpm exercises:arrays`. Ze blijven draaien en lopen opnieuw zodra je opslaat.
   Alleen één stap bekijken? `pnpm exercises:arrays 03`.
2. Open het bestand van de stap (bijv. `03-filter.ts`). Elke functie gooit nu `Nog niet gemaakt`: alle tests zijn **rood**.
3. Lees eerst de docs bij de stap. Vervang daarna de `throw` door je eigen code.
4. Rood? **Lees de foutmelding.** Vitest laat zien wat er verwacht werd (`Expected`) en wat jij teruggaf (`Received`). Zet eventueel een `console.log` in je functie. Pas daarna om een hint vragen.
5. Alles groen? Vink de stap af.

Type-fouten in je oefenbestanden zie je in VS Code, of met `pnpm exec tsc -p exercises/js-arrays`.

In `data.ts` staan de films (`movies`) en de credits (`credits`). Kijk daar eerst even rond: je moet weten welke velden er zijn.

---

## Stap 1: callbacks

- [x] 1a `isHighlyRated`
- [x] 1b `formatTitle`
- [x] 1c `keepMovies`

**Waarom:** elke array-methode in deze cursus krijgt een functie mee (een _callback_) die hij zelf aanroept. Snap je dat, dan snap je ze allemaal. In 1c bouw je met een gewone `for...of`-loop zelf na wat `.filter` eigenlijk doet.

**Lees eerst:**

- [MDN: Callback function](https://developer.mozilla.org/en-US/docs/Glossary/Callback_function): wat een callback is
- [MDN: Arrow functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions): de korte `=>`-schrijfwijze

**Hints:**

- 1b: `format` is gewoon een functie. Wat doe je met een functie om er iets uit terug te krijgen?
- 1c: begin met een lege array. Wanneer zet je een film erin? Wie beslist dat: jij, of `test`?
- In de test van 1c wordt `isHighlyRated` meegegeven **zonder** haakjes. Waarom zonder?

## Stap 2: `map`

- [x] 2a `getTitles`
- [x] 2b `toMovieCards`
- [x] 2c `getPosterUrls`

**Waarom:** `map` zet elk item om naar iets anders. Er komt altijd precies evenveel uit als erin gaat. In je app: `toMediaItem`, `imageUrl` en elke `{#each}` over omgezette data.

**Lees eerst:**

- [MDN: Array.prototype.map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)
- [javascript.info: Array methods, het stuk "Transform an array"](https://javascript.info/array-methods#transform-an-array)

**Hints:**

- De callback van `map` krijgt één film binnen. Wat moet hij voor die ene film teruggeven?
- 2b: wil je een object teruggeven vanuit een arrow function zonder `return`? Kijk op MDN bij "returning object literals".
- 2b: `'2024-02-27'` is een string. Welk deel heb je nodig, en hoe maak je er een getal van?
- 2c: kun je hier iets gebruiken uit de ternary die je in stap 35 hebt geleerd?

## Stap 3: `filter`

- [x] 3a `getHighlyRated`
- [x] 3b `withPoster`
- [x] 3c `byGenre`
- [x] 3d `excludeIds`

**Waarom:** `filter` houdt items over waarvoor de callback `true` teruggeeft. Wat eruit komt is even lang of korter. In je app: lijst-items verwijderen, zoekresultaten zonder personen.

**Lees eerst:**

- [MDN: Array.prototype.filter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)
- [MDN: Array.prototype.includes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes)
- [MDN: Logical NOT (!)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT)

**Hints:**

- Vergelijk 3a met je `keepMovies` uit stap 1. Wat is hier de `test`?
- 3c: `genre_ids` is zelf ook een array. Welke methode zegt of iets in een array zit?
- 3d: lees de vraag hardop: "houd de film over als zijn id **niet** in `ids` zit". Waar komt het "niet" in je code?

## Stap 4: `find`, `some`, `every`

- [x] 4a `findById`
- [x] 4b `hasGenre`
- [x] 4c `allHavePoster`
- [x] 4d `isInList`

**Waarom:** soms wil je geen nieuwe lijst, maar **één** film (`find`) of **één** antwoord, ja of nee (`some` en `every`). In je app: `myList.has`, een detailpagina die één item zoekt.

**Lees eerst:**

- [MDN: Array.prototype.find](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find)
- [MDN: Array.prototype.some](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some)
- [MDN: Array.prototype.every](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every)

**Hints:**

- Wat geeft `find` terug als er niets gevonden wordt? Past dat bij het return-type van 4a?
- 4d: de tweede test gebruikt een **kopie** van de film. Waarom faalt `list.includes(movie)` dan? Waarop moet je vergelijken?

## Stap 5: sorteren

- [x] 5a `sortByRating`
- [x] 5b `sortByTitle`
- [x] 5c `sortByNewest`

**Waarom:** sorteren met een vergelijkfunctie. In je app: de bekendste films van een acteur.

**Lees eerst:**

- [MDN: Array.prototype.toSorted](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted): en waarom niet `sort`?
- [MDN: Array.prototype.sort, het stuk "compareFn"](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort#comparefn): wat een negatief of positief getal betekent
- [MDN: String.prototype.localeCompare](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare)

**Hints:**

- De vergelijkfunctie krijgt **twee** films, `a` en `b`. Als je `a - b` doet, wat komt er dan eerst: laag of hoog?
- 5b: titels zijn strings. Kun je strings van elkaar aftrekken?
- 5c: datums als `'2024-02-27'` kun je net als titels vergelijken. Waarom werkt dat bij dit formaat?

## Stap 6: `Set`

- [x] 6a `countUnique`
- [x] 6b `uniqueGenreIds`
- [x] 6c `uniqueById`

**Waarom:** een `Set` onthoudt elke waarde maar één keer. Dat is precies wat je bij stap 36 nodig had: dubbele films van een acteur eruit, anders crasht Svelte met dubbele keys.

**Lees eerst:**

- [MDN: Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set): kijk naar `add`, `has` en `size`
- [javascript.info: Map and Set, het stuk "Set"](https://javascript.info/map-set#set)

**Hints:**

- 6a: wat gebeurt er als je een array met dubbele getallen in `new Set(...)` stopt?
- 6b: je hebt een array van films, en elke film heeft een array met genres. Loop eerst door de films, en daarbinnen door de genres. Hoe krijg je een `Set` daarna weer terug naar een array?
- 6c: maak eerst een lege `Set` voor de ids die je al gezien hebt. Daarna gebruik je `filter`. Wat moet de callback **controleren**, en wat moet hij **onthouden**?

## Stap 7: destructuring en spread

- [x] 7a `getSummary`
- [x] 7b `withMediaType`
- [x] 7c `addToList`
- [x] 7d `firstAndRest`

**Waarom:** je haalt waarden uit objecten en arrays, en je maakt **nieuwe** objecten en arrays zonder de oude te veranderen. In je app: `$props()`, `myList.add` en de MovieResult-types.

**Lees eerst:**

- [MDN: Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)
- [MDN: Spread syntax (...)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)

**Hints:**

- 7a: je kunt destructuren direct op de plek van de parameter. Hoe schrijf je `const { title } = props` in Svelte?
- 7b: `{ ...movie }` maakt een kopie. Hoe zet je er nog een veld bij?
- 7c: wanneer geef je de lijst ongewijzigd terug? Gebruik dat als guard clause. `isInList` staat in een ander bestand, dus die moet je eerst **importeren**. Je hoeft zelf niet te loopen: `isInList` doet dat al.
- 7d: `const [first, ...rest] = ...` Wat staat er na het `=`-teken?

## Stap 8: methodes aan elkaar koppelen

- [x] 8a `getTopTitles`
- [x] 8b `toGenreRow`
- [x] 8c Toepassen in je app

**Waarom:** in echte code combineer je bovenstaande methodes achter elkaar: `.filter(...).toSorted(...).slice(...).map(...)`.

**Lees eerst:**

- [MDN: Array.prototype.slice](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice)

**Hints:**

- 8a: schrijf eerst de stappen in gewone taal op (welke films, welke volgorde, hoeveel, wat wil je eruit). Elke zin is één methode.
- 8a: maakt de volgorde van de stappen uit? Wat gaat er mis als je `slice` vóór `filter` doet?
- 8b: kun je functies uit eerdere stappen hergebruiken?

**8c:** zoek in `src/` een plek waar je nu een loop, een hulpvariabele of dubbele code gebruikt die netter kan met een methode uit deze cursus. Leg uit waarom het beter wordt, en pas het daarna pas aan.

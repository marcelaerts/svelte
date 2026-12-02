# 🎬 Course: Bouw je eigen Netflix-dashboard met SvelteKit

In deze course bouw je stap voor stap een Netflix-achtig dashboard met films en series van [TMDB](https://www.themoviedb.org).
Je schrijft **alle code zelf**. Bij elke stap krijg je een opdracht en hints, maar nooit de oplossing.

**Je project:** SvelteKit 3 · Svelte 5 (runes) · TypeScript · Tailwind CSS 4 · pnpm

---

## Zo werk je met deze course

1. Lees eerst het **Doel** en de **Opdracht**.
2. Probeer het eerst zelf. Fouten maken hoort erbij, en de foutmelding is vaak je beste hint.
3. Kom je er niet uit? Klap dan pas de **💡 Hint** open.
4. Vink bij **Klaar als…** alles af voordat je doorgaat naar de volgende stap.
5. Nog steeds vast? Vraag Claude bijvoorbeeld:
   - _"Geef me een extra hint voor stap 9"_
   - _"Review mijn code van stap 14"_
   - _"Leg uit wat deze foutmelding betekent"_

   Je krijgt dan uitleg en feedback, maar geen oplossing.

**Handige bronnen**

- Svelte-tutorial (interactief, echt een aanrader): https://svelte.dev/tutorial
- Svelte-docs: https://svelte.dev/docs/svelte
- SvelteKit-docs: https://svelte.dev/docs/kit
- TMDB API-docs: https://developer.themoviedb.org/reference
- Tailwind-docs: https://tailwindcss.com/docs

> 💡 **Tip:** Maak een git-commit na elke afgeronde stap (`git init` doe je één keer). Gaat er iets mis, dan kun je altijd terug.

---

## Module 0: Voorbereiding

### Stap 1: Leer je project kennen

**Doel:** Begrijpen hoe een SvelteKit-project in elkaar zit.

**Opdracht:**

- Start de development server en open de site in je browser.
- Bekijk de mappen `src/routes` en `src/lib`. Wat staat waar?
- Verander de tekst op de homepage in "Mijn Netflix" en kijk wat er in de browser gebeurt.

<details>
<summary>💡 Hint</summary>

- Kijk in `package.json` bij `"scripts"`: daar staat welk commando de dev server start. Je voert het uit met `pnpm <scriptnaam>`.
- In SvelteKit wordt elke map in `src/routes` een URL. Het bestand `+page.svelte` is de pagina zelf.
- `+layout.svelte` is de "omlijsting" om alle pagina's heen. Zie je waar de pagina erin wordt geplaatst?
- Docs: https://svelte.dev/docs/kit/project-structure

</details>

**Klaar als…**

- [x] De site draait op `localhost`
- [x] Je ziet "Mijn Netflix" zonder dat je de pagina handmatig ververst
- [x] Je kunt in eigen woorden uitleggen wat `+page.svelte` en `+layout.svelte` doen

---

### Stap 2: Een TMDB-account en API-token

**Doel:** Toegang krijgen tot de filmdata.

**Opdracht:**

- Maak een (gratis) account aan op themoviedb.org.
- Vraag een API-key aan in je accountinstellingen.
- Zoek het **API Read Access Token** op (een lange tekst die begint met `eyJ…`).

<details>
<summary>💡 Hint</summary>

- Je vindt het onder _Settings → API_.
- Je krijgt twee dingen: een korte "API Key" en een lange "Read Access Token". In deze course gebruik je het **token**.
- Het token is geheim, net als een wachtwoord. Deel het nooit en zet het nooit direct in je code.

</details>

**Klaar als…**

- [x] Je hebt het Read Access Token ergens veilig bewaard (bijvoorbeeld in een wachtwoordmanager)

---

### Stap 3: Test de API buiten Svelte

**Doel:** Oefenen met `fetch`, `async`/`await` en JSON, voordat er Svelte bij komt.

**Opdracht:**

- Maak in de root van je project een bestand `.env` en zet je token erin onder de naam `TMDB_TOKEN`.
- Maak een los bestand `test-api.js` (buiten `src`).
- Schrijf daarin code die de **populaire films** ophaalt bij TMDB en de titels van alle films in de terminal print.
- Voer het bestand uit met Node.

<details>
<summary>💡 Hint 1: het verzoek</summary>

- De basis-URL van de API is `https://api.themoviedb.org/3`.
- Zoek in de TMDB-docs het endpoint voor "popular movies".
- Je token stuur je mee in een **header**: `Authorization` met de waarde `Bearer <jouw token>`. Zoek op MDN hoe je headers meegeeft aan `fetch`.

</details>

<details>
<summary>💡 Hint 2: Node en .env</summary>

- Node kan zelf een `.env`-bestand inlezen. Zoek op naar de optie `--env-file`.
- In Node lees je een environment variable uit via `process.env`.
- Kijk ook in `.gitignore`: staat `.env` erin? Waarom is dat belangrijk?

</details>

<details>
<summary>💡 Hint 3: de data</summary>

- `fetch` geeft een _response_ terug, niet meteen de data. Je hebt nog een extra stap nodig om de JSON eruit te halen.
- Log eerst het hele object en bekijk de vorm: waar zit de lijst met films?
- Om over een array te lopen kun je bijvoorbeeld `forEach` of `map` gebruiken.
- MDN over fetch: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch

</details>

**Klaar als…**

- [x] Je ziet een lijst met filmtitels in je terminal
- [x] Je weet hoe één film-object eruitziet: welke velden heeft het (`title`, `poster_path`, …)?
- [x] Bonus: de titels zijn in het Nederlands (zoek naar de `language`-parameter)

---

## Module 1: Svelte-basics (met nepdata)

> Je gebruikt in deze module bewust **nepdata**. Zo leer je eerst Svelte zelf, zonder dat er API-problemen tussen zitten.

### Stap 4: Je eerste component

**Doel:** Een component maken die data ontvangt via props.

**Opdracht:**

- Maak `src/lib/components/MovieCard.svelte`.
- De component krijgt een `title` en een `rating` binnen en toont die.
- Gebruik de component op je homepage met een verzonnen film.

<details>
<summary>💡 Hint</summary>

- In Svelte 5 ontvang je props met de rune `$props()`.
- Met TypeScript kun je aangeven welke props er zijn en wat hun type is.
- Kijk naar `+layout.svelte`: daar wordt `$props()` al gebruikt.
- In `package.json` staat een alias `#lib`, en die wordt al gebruikt in `+layout.svelte`. Gebruik hem om je component te importeren.
- Docs: https://svelte.dev/docs/svelte/$props

</details>

**Klaar als…**

- [x] Je kaartje staat op de homepage
- [x] Je kunt de component twee keer gebruiken met verschillende films

---

### Stap 5: Een lijst tonen

**Doel:** Over een array lopen in je template.

**Opdracht:**

- Maak op de homepage een array met 3 nepfilms (objecten met `id`, `title` en `rating`).
- Toon voor elke film een `MovieCard`.

<details>
<summary>💡 Hint</summary>

- Svelte heeft hiervoor een _each block_.
- Geef elk item een **key**. Waarom is dat handig? Lees het na in de docs.
- Docs: https://svelte.dev/docs/svelte/each

</details>

**Klaar als…**

- [x] Je ziet 3 kaartjes
- [x] Voeg je een 4e film toe aan de array, dan verschijnt er automatisch een 4e kaartje

---

### Stap 6: Interactie met state

**Doel:** Begrijpen wat reactieve state is.

**Opdracht:**

- Geef `MovieCard` een knop "Meer info".
- Klik je erop, dan verschijnt er een korte beschrijving. Klik je nog een keer, dan verdwijnt die weer.

<details>
<summary>💡 Hint</summary>

- Je hebt een variabele nodig die Svelte "in de gaten houdt": de rune `$state`.
- Een klik vang je op met het attribuut `onclick`.
- Iets tonen of verbergen doe je met een _if block_.
- Docs: https://svelte.dev/docs/svelte/$state en https://svelte.dev/docs/svelte/if

</details>

**Klaar als…**

- [x] De beschrijving klapt open en dicht
- [x] Elk kaartje werkt los van de andere (open je er één, dan blijven de andere dicht)

---

### Stap 7: Afgeleide waarden

**Doel:** Waarden berekenen uit andere waarden.

**Opdracht:**

- Toon de score in een kleur: groen bij 7 of hoger, oranje bij 5 tot 7, en rood bij lager dan 5.
- Toon de score afgerond op één decimaal.

<details>
<summary>💡 Hint</summary>

- Een waarde die automatisch meeverandert met een andere waarde maak je met `$derived`.
- Tailwind-kleuren zijn gewoon classes, bijvoorbeeld `text-green-500`. Je kunt een class ook dynamisch maken.
- Afronden: zoek op `toFixed` (MDN).
- Docs: https://svelte.dev/docs/svelte/$derived

</details>

**Klaar als…**

- [x] Elke score heeft de juiste kleur
- [x] Verander je een score in je nepdata, dan verandert de kleur mee

---

## Module 2: Echte data ophalen

### Stap 8: Je token veilig gebruiken in SvelteKit

**Doel:** Begrijpen waarom geheimen alleen op de server mogen staan.

**Opdracht:**

- Zorg dat SvelteKit je `TMDB_TOKEN` uit `.env` kent als **private** variabele.

<details>
<summary>💡 Hint</summary>

- In **SvelteKit 3** declareer je environment variables in het bestand `src/env.ts` met de functie `defineEnvVars` uit `@sveltejs/kit/env`.
- Private variabelen importeer je daarna uit `$app/env/private`. Die module werkt **alleen op de server**. Wat zou er gebeuren als je je token in de browser-code gebruikt?
- Let op: veel tutorials online gebruiken nog `$env/static/private`. Dat is de oude manier van SvelteKit 2.
- Docs: https://svelte.dev/docs/kit/environment-variables

</details>

**Klaar als…**

- [x] `pnpm check` geeft geen fouten
- [x] Je kunt uitleggen waarom je het token niet in een `.svelte`-bestand gebruikt

---

### Stap 9: Je eerste load-functie

**Doel:** Data ophalen op de server en doorgeven aan je pagina.

**Opdracht:**

- Maak naast je homepage een bestand `+page.server.ts`.
- Haal daarin de populaire films op (zoals in stap 3).
- Vervang je nepdata op de homepage door de echte films.

<details>
<summary>💡 Hint</summary>

- Exporteer een functie met de naam `load`. Wat je daaruit teruggeeft, komt in je pagina binnen als de prop `data`.
- Gebruik voor typesafety de types uit `./$types`: `PageServerLoad` voor de load-functie en `PageProps` in je pagina.
- Je oude test-code uit stap 3 lijkt hier veel op.
- Docs: https://svelte.dev/docs/kit/load

</details>

**Klaar als…**

- [x] Je homepage toont echte populaire films
- [x] In het Network-tabblad van je browser zie je **geen** verzoek naar `api.themoviedb.org`. Waarom niet?

---

### Stap 10: Een herbruikbare API-helper

**Doel:** Code niet herhalen (het "DRY"-principe).

**Opdracht:**

- Maak `src/lib/server/tmdb.ts`.
- Schrijf daarin een functie die een TMDB-pad krijgt (bijvoorbeeld `/movie/popular`) en de JSON teruggeeft.
- De functie regelt zelf de basis-URL, de header met het token en `language=nl-NL`.
- Gebruik deze functie in je load-functie.

<details>
<summary>💡 Hint</summary>

- Alles in een map met de naam `server` binnen `src/lib` mag alleen op de server worden gebruikt. SvelteKit bewaakt dat voor je.
- Wat moet er gebeuren als TMDB een fout teruggeeft? Kijk naar `response.ok`.
- Extra query-parameters kun je netjes toevoegen met `URL` en `searchParams` (MDN).
- Docs: https://svelte.dev/docs/kit/server-only-modules

</details>

**Klaar als…**

- [x] Je load-functie is nu een paar regels korter
- [x] Het token staat nog maar op één plek in je code

---

### Stap 11: TypeScript-types

**Doel:** Je editor laten helpen met autocomplete en foutmeldingen.

**Opdracht:**

- Maak een type `Movie` met alleen de velden die je gebruikt.
- TMDB stuurt de films niet los terug, maar in een "verpakking" (met `page`, `results`, …). Maak ook een type voor die response, met alleen de velden die je gebruikt.
- Verbind de types door je app. Volg de weg van de data, van de API naar het scherm:
  1. `src/lib/types.ts`: de types zelf
  2. je helper (`tmdb.ts`): wat geeft de functie terug?
  3. je load-functie (`+page.server.ts`): wat stuur je door naar de pagina?
  4. je pagina (`+page.svelte`): hoe geef je een film door aan `MovieCard`?
  5. `MovieCard`: welke props verwacht het component?

<details>
<summary>💡 Hint</summary>

- Kijk naar je console-log uit stap 3 om te zien welke velden er zijn.
- Velden die leeg kunnen zijn (zoals `poster_path`) kunnen `null` zijn. Hoe schrijf je dat in TypeScript?
- `response.json()` weet niet wat de API stuurt, dus het resultaat is `any`. Zolang je helper `any` teruggeeft, kent de rest van je app je types niet.
- Een `async` functie geeft altijd een `Promise` terug. Hoe vertel je TypeScript wát er in die `Promise` zit?
- Beweeg je muis over een variabele in VS Code om te zien welk type TypeScript denkt dat het is.
- Docs: [Return Type Annotations](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#return-type-annotations), [Functions Which Return Promises](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#functions-which-return-promises), [Typing `$props`](https://svelte.dev/docs/svelte/typescript), [SvelteKit Types](https://svelte.dev/docs/kit/types)

</details>

<details>
<summary>🧩 Bonus</summary>

- Andere TMDB-lijsten (zoals top rated of zoekresultaten) gebruiken dezelfde verpakking, maar met andere items in `results`. Kun je één type maken dat voor elke lijst werkt? Zoek op [_generics_](https://www.typescriptlang.org/docs/handbook/2/generics.html).

</details>

**Klaar als…**

- [x] Als je in `+page.server.ts` je muis over `data` houdt, zie je géén `any`
- [x] Als je `movie.` typt, stelt VS Code de juiste velden voor
- [x] `pnpm check` geeft geen fouten

---

### Stap 12: Posters tonen

**Doel:** Werken met afbeeldingen van een externe bron.

**Opdracht:**

- Toon de poster van elke film op de `MovieCard`.
- Zorg dat er iets nettes verschijnt als een film geen poster heeft.

<details>
<summary>💡 Hint</summary>

- `poster_path` is alleen het laatste stukje van de URL. Zoek in de TMDB-docs op "Image Basics" hoe je de volledige URL opbouwt.
- Er zijn verschillende maten (`w200`, `w500`, `original`, …). Welke past bij een klein kaartje?
- Vergeet de `alt`-tekst niet.
- Kun je de URL-logica in een kleine helperfunctie stoppen, zodat je hem ook voor backdrops kunt gebruiken?
- Docs: https://developer.themoviedb.org/docs/image-basics

</details>

**Klaar als…**

- [x] Elke kaart toont een poster of een nette placeholder
- [x] Elke afbeelding heeft een zinvolle `alt`-tekst

---

## Module 3: De homepage

### Stap 13: Meerdere rijen laden

**Doel:** Meerdere API-verzoeken tegelijk doen.

**Opdracht:**

- Laad op de homepage drie lijsten: **Trending deze week**, **Populair** en **Best beoordeeld**.

<details>
<summary>💡 Hint</summary>

- Zoek de juiste endpoints in de TMDB-docs.
- Drie keer `await` achter elkaar werkt, maar dan wacht elk verzoek op het vorige. Zoek op `Promise.all` om ze tegelijk uit te voeren.
- Meet het verschil eens met het Network-tabblad of met `console.time`.

</details>

**Klaar als…**

- [x] Je load-functie geeft drie lijsten terug
- [x] De verzoeken worden tegelijk uitgevoerd

---

### Stap 14: Een rij-component

**Doel:** Componenten samenstellen uit andere componenten.

**Opdracht:**

- Maak `MovieRow.svelte` met een titel en een lijst films.
- De rij scrollt horizontaal, net als bij Netflix.
- Gebruik de component drie keer op de homepage.

<details>
<summary>💡 Hint</summary>

- Je gebruikt `MovieCard` gewoon binnen `MovieRow`.
- Je gebruikt de shadcn-carousel al op de homepage. Verhuis die (met de kop en de knoppen) naar `MovieRow`.
- Welke props heeft `MovieRow` nodig om drie verschillende rijen te tonen?
- Bonus: kijk naar de Embla-opties `loop` en `slidesToScroll` (via `opts` op `Carousel.Root`).

</details>

**Klaar als…**

- [x] Drie rijen onder elkaar, die elk horizontaal scrollen
- [x] Alle kaarten zijn even breed

---

### Stap 15: De hero-banner

**Doel:** Een opvallende header bouwen met een achtergrondafbeelding.

**Opdracht:**

- Bovenaan de homepage staat een grote banner met de backdrop van één film (bijvoorbeeld de eerste trending film), plus de titel, de beschrijving en een knop "Meer info".

<details>
<summary>💡 Hint</summary>

- Gebruik `backdrop_path` in plaats van `poster_path`, met een grotere maat.
- Tekst leesbaar maken op een foto: zoek op Tailwind _gradient_ (`bg-linear-to-t` en verder).
- Lange beschrijvingen inkorten: zoek op Tailwind `line-clamp`.
- Bonus: kies elke keer een willekeurige film (`Math.random`). Doe je dat op de server of in de browser, en maakt dat verschil?

</details>

**Klaar als…**

- [x] De banner vult de breedte van het scherm
- [x] De tekst is goed leesbaar

---

### Stap 16: Netflix-stijl

**Doel:** Oefenen met Tailwind.

**Opdracht:**

- Geef de hele site een donker thema.
- Laat kaarten iets groter worden als je er met de muis overheen gaat.

<details>
<summary>💡 Hint</summary>

- Dark mode staat al aan (`class="dark"` in `app.html`) en Netflix-rood zit al in `--primary`. Gebruik in je componenten de shadcn-kleuren (`bg-background`, `bg-card`, `text-muted-foreground`, `bg-primary`…) in plaats van `neutral-…` en `red-600`.
- Zoek op Tailwind `hover:`, `scale-…` en `transition`.
- Docs: https://shadcn-svelte.com/docs/theming

</details>

**Klaar als…**

- [x] Het voelt als een streamingdienst 😎

---

## Module 4: De detailpagina

### Stap 17: Een dynamische route

**Doel:** Eén pagina gebruiken voor alle films.

**Opdracht:**

- Maak een route waarbij `/movie/550` de pagina van de film met id 550 toont.
- Toon voorlopig alleen het id op de pagina.

<details>
<summary>💡 Hint</summary>

- Een stuk van de URL dat varieert, maak je met een map met **vierkante haken** in de naam.
- In je load-functie vind je de waarde in `params`.
- Docs: https://svelte.dev/docs/kit/routing

</details>

**Klaar als…**

- [x] `/movie/550` en `/movie/27205` tonen elk hun eigen id

---

### Stap 18: Filmdetails tonen

**Doel:** Een volledige detailpagina bouwen.

**Opdracht:**

- Haal de details van de film op en toon: backdrop, poster, titel, jaar, speelduur, genres, score en beschrijving.

<details>
<summary>💡 Hint</summary>

- Het detail-endpoint geeft meer velden terug dan de lijst-endpoints. Heb je een nieuw type nodig, of kun je `Movie` uitbreiden? Zoek op TypeScript `extends`.
- Speelduur komt in minuten. Kun je er "2u 19m" van maken? (Tip: `Math.floor` en `%`)
- Alleen het jaar uit een datum halen: denk aan `slice`, of aan het `Date`-object.
- `genres` is een array met objecten. Hoe toon je die als labels naast elkaar?

</details>

**Klaar als…**

- [x] Alle gevraagde info staat op de pagina
- [x] De pagina past qua stijl bij je homepage

---

### Stap 19: Cast en trailer

**Doel:** Extra data ophalen en iets van buiten embedden.

**Opdracht:**

- Toon de eerste 10 acteurs (met foto, naam en rol).
- Toon de YouTube-trailer als die er is.
- Opruimen: de score (afronden, kleur en de badge zelf) staat dubbel in `MovieCard.svelte` en de detailpagina. Maak er één herbruikbare component van in `$lib/components`.

<details>
<summary>💡 Hint</summary>

- Je kunt dit met losse verzoeken doen, maar TMDB heeft een handige query-parameter: `append_to_response`. Daarmee haal je alles in één verzoek op.
- `slice` helpt om alleen de eerste 10 te pakken.
- In de video-lijst zitten ook teasers en clips. Gebruik `find` om een video te zoeken met `site` = YouTube en `type` = Trailer.
- Een YouTube-video embed je met een `<iframe>`. Zoek op het "embed"-URL-formaat van YouTube.
- Nederlandse taal: soms zijn er geen Nederlandse trailers. Zoek in de docs op `include_video_language`.
- Score-component: wil je alleen logica delen, dan volstaat een `.ts`-functie. Deel je ook markup, dan is een component de juiste keuze. Moet de badge op de detailpagina groter? Geef een `class`-prop mee en voeg die samen met `cn()`, met de prop als laatste.

</details>

**Klaar als…**

- [x] Je ziet een rij met acteurs
- [x] De trailer speelt af, en zonder trailer gaat er niets kapot
- [x] De score-logica staat op één plek en wordt door beide componenten gebruikt

---

### Stap 20: Foutafhandeling

**Doel:** Netjes omgaan met dingen die misgaan.

**Opdracht:**

- Ga naar `/movie/999999999` of `/movie/hallo`. Wat gebeurt er?
- Zorg dat de gebruiker een nette 404-pagina ziet, in jouw stijl.

<details>
<summary>💡 Hint</summary>

- SvelteKit heeft een `error`-functie die je kunt gooien vanuit je load-functie.
- Je eigen foutpagina maak je met een bestand `+error.svelte`. In welke map zet je dat?
- In `+error.svelte` vind je de foutinfo via `page` uit `$app/state`.
- Docs: https://svelte.dev/docs/kit/errors

</details>

**Klaar als…**

- [x] Een niet-bestaande film toont jouw 404-pagina
- [x] Er staat een link "Terug naar home" op

---

### Stap 21: Linken vanaf de homepage

**Doel:** Pagina's met elkaar verbinden.

**Opdracht:**

- Maak elke `MovieCard` klikbaar zodat je naar de detailpagina gaat.
- Laat de knop "Meer info" in de hero-banner ook naar de detailpagina gaan.

<details>
<summary>💡 Hint</summary>

- In SvelteKit gebruik je gewoon een `<a href="…">`. SvelteKit regelt zelf de snelle navigatie.
- Test of slepen in de carousel niet per ongeluk een film opent.
- Wat doe je nu met je "Meer info"-toggle uit stap 6? Mag die weg?
- Bonus: zoek op `data-sveltekit-preload-data`. Wat doet het als je over een link hovert?
- Docs: https://svelte.dev/docs/kit/link-options

</details>

**Klaar als…**

- [x] Je kunt van home naar een film klikken en met de terugknop weer terug

---

## Module 5: Layout en navigatie

### Stap 22: Een navigatiebalk

**Doel:** Iets op elke pagina tonen.

**Opdracht:**

- Maak een navbar met je logo/naam en de links Home, Films, Series en Mijn lijst. (Die pagina's bouw je later; een 404 is voorlopig prima.)
- De navbar staat op elke pagina.
- De link van de pagina waar je bent, valt op.

<details>
<summary>💡 Hint</summary>

- Welk bestand staat om alle pagina's heen?
- De huidige URL vind je in `page.url.pathname` (uit `$app/state`).
- Bonus: laat de navbar bovenaan blijven staan bij scrollen (zoek op Tailwind `sticky` of `fixed`). Wat gebeurt er dan met je hero-banner?
- `overflow-x-clip` staat nu op de `<main>` van je homepage. Hoort dat niet eerder in je layout, nu er meer pagina's komen?

</details>

**Klaar als…**

- [x] De navbar staat op elke pagina, ook op de detailpagina en de 404-pagina
- [x] De actieve link is zichtbaar anders

---

### Stap 23: Een laadindicator

**Doel:** De gebruiker feedback geven tijdens het laden.

**Opdracht:**

- Toon een balkje of spinner zolang er een nieuwe pagina laadt.

<details>
<summary>💡 Hint</summary>

- Kijk wat `navigating` uit `$app/state` je vertelt.
- Je ziet het niet goed op een snelle verbinding? Zet in Chrome DevTools de _Network throttling_ op "Slow 4G".
- Docs: https://svelte.dev/docs/kit/$app-state#navigating

</details>

**Klaar als…**

- [x] Met een trage verbinding zie je de indicator verschijnen en verdwijnen

---

## Module 6: Series

### Stap 24: Een detailpagina voor series

**Doel:** Ontdekken hoe verschillende data toch op elkaar lijkt.

**Opdracht:**

- Maak een detailpagina `/tv/[id]` voor series.
- Toon minimaal: titel, jaar van de eerste aflevering, aantal seizoenen, genres en beschrijving.

<details>
<summary>💡 Hint</summary>

- Haal eerst één serie op en log de data. Vergelijk die met een film: welke velden heten anders? (Kijk bijvoorbeeld naar de titel en de datum.)
- Hoeveel code kun je hergebruiken van je film-detailpagina?

</details>

**Klaar als…**

- [x] `/tv/1399` toont een serie
- [x] Je hebt een lijstje met de verschillen tussen film- en seriedata

---

### Stap 25: Herbruikbare componenten

**Doel:** Eén component laten werken voor meerdere soorten data.

**Opdracht:**

- Zorg dat `MovieCard` en `MovieRow` werken voor films **en** series, en naar de juiste detailpagina linken.

<details>
<summary>💡 Hint</summary>

Er zijn meerdere oplossingen. Denk na over de voor- en nadelen:

- **Optie A:** Geef een extra prop mee, zoals `mediaType`.
- **Optie B:** Zet de TMDB-data in je helper om naar één eigen type (bijvoorbeeld `MediaItem` met altijd een `title` en een `type`). Je componenten hoeven dan het verschil niet te kennen.

Misschien wil je je componenten ook een nieuwe naam geven (`MediaCard`?). Met de rename-functie van VS Code (F2) gaat dat snel.
</details>

**Klaar als…**

- [x] Eén kaart-component toont zowel films als series
- [x] Klikken brengt je naar de juiste detailpagina

---

### Stap 26: Pagina's voor films en series

**Doel:** Je kennis toepassen op nieuwe pagina's.

**Opdracht:**

- Voeg op de homepage een rij "Populaire series" toe.
- Maak de pagina's `/movies` en `/series` met elk een paar rijen. Een idee is per genre.

<details>
<summary>💡 Hint</summary>

- Kijk in de TMDB-docs naar het `discover`-endpoint en de parameter `with_genres`.
- De lijst met genres heeft ook een eigen endpoint.
- Zie je veel herhaling in je pagina's? Zou je de genre-rij-logica in je helper kunnen stoppen?

</details>

**Klaar als…**

- [x] Alle links in je navbar (behalve Mijn lijst) werken

---

## Module 7: Zoeken

### Stap 27: Een zoekpagina

**Doel:** Werken met formulieren en query-parameters in de URL.

**Opdracht:**

- Maak een zoekveld in de navbar.
- Als je zoekt, kom je op `/search?q=batman`.

<details>
<summary>💡 Hint</summary>

- Een gewoon HTML-`<form>` met `method="GET"` en een `action` zet de invoer automatisch in de URL. Je hebt hiervoor dus geen JavaScript nodig.
- Het `name`-attribuut van je `<input>` bepaalt de naam in de URL.
- In de load-functie van `/search` vind je de zoekterm via `url.searchParams`.

</details>

**Klaar als…**

- [x] Zoeken brengt je naar `/search?q=…`
- [x] De zoekpagina toont de zoekterm ("Resultaten voor …")

---

### Stap 28: Zoekresultaten

**Doel:** Gemengde data tonen en lege toestanden afhandelen.

**Opdracht:**

- Toon de resultaten in een grid, met films en series door elkaar.
- Toon een vriendelijke melding als er niets is gevonden, en ook als er geen zoekterm is.

<details>
<summary>💡 Hint</summary>

- Zoek in de docs op het endpoint `search/multi`.
- Dat endpoint geeft ook **personen** terug. Hoe filter je die eruit? (Kijk naar het veld `media_type`.)
- Een grid maak je met Tailwind `grid` en `grid-cols-…`. Kijk ook naar responsive varianten zoals `md:`.
- Een _if block_ heeft ook een `{:else}`.

</details>

**Klaar als…**

- [x] Zoeken op "batman" geeft films en series
- [x] Zoeken op "xqzwv" geeft een nette melding
- [x] Je kunt de URL van een zoekopdracht delen en die werkt meteen

---

### Stap 29 (bonus): Live zoeken

**Doel:** Reageren op typen, zonder de API te overspoelen.

**Opdracht:**

- De resultaten verschijnen al tijdens het typen, zonder dat je op Enter drukt.

Deze stap is opgedeeld in kleine stukjes. Doe ze in volgorde en test na elk stukje.

**29a: Luisteren naar typen**

- Laat in de console de tekst zien die in het zoekveld staat, bij elke toets.

<details>
<summary>💡 Hint</summary>

- Welk event wordt afgevuurd bij elke wijziging van een `<input>`? (Niet `change`.)
- Waar vind je de huidige waarde? Kijk naar `event.currentTarget`.

</details>

- [x] Bij elke toets zie je de actuele zoektekst in de console

**29b: Navigeren vanuit code**

- Ga bij elke toets naar `/search?q=…` met de getypte tekst, zonder formulier.

<details>
<summary>💡 Hint</summary>

- Kijk naar `goto` uit `$app/navigation`.
- Wat gebeurt er met spaties of tekens als `&` in de URL? Zoek op `encodeURIComponent`, of bouw de URL met `URLSearchParams`.
- Docs: https://svelte.dev/docs/kit/$app-navigation#goto

</details>

- [x] Typen verandert de URL en de resultaten

**29c: Het zoekveld blijft bruikbaar**

- Je merkt waarschijnlijk dat je na elke letter uit het zoekveld wordt gegooid, en dat de terugknop elke letter apart terugzet. Los beide op.

<details>
<summary>💡 Hint</summary>

- Bekijk de opties van `goto`. Welke houdt de focus vast, en welke vervangt de huidige pagina in de geschiedenis in plaats van een nieuwe toe te voegen?

</details>

- [x] Je kunt gewoon doortypen
- [x] De terugknop springt niet letter voor letter terug

**29d: Debounce**

- Stuur pas een verzoek als de gebruiker even stopt met typen.

<details>
<summary>💡 Hint</summary>

- Zoek op **debounce**. Je hebt `setTimeout` en `clearTimeout` nodig.
- Waar bewaar je de timer, zodat de volgende toets de vorige kan annuleren?
- Probeer een paar waarden voor de wachttijd. Wat voelt snel, maar niet onrustig?

</details>

- [x] Resultaten verschijnen pas als je even pauzeert

**29e: De puntjes op de i**

- Wat gebeurt er als je het zoekveld helemaal leegmaakt? En als je typt terwijl je nog niet op `/search` bent?
- Ververs `/search?q=batman`: staat "batman" dan nog in het zoekveld?

<details>
<summary>💡 Hint</summary>

- De huidige URL vind je via `page` uit `$app/state`.

</details>

- [x] Een leeg zoekveld geeft geen rare situatie
- [x] Na een refresh staat de zoekterm nog in het zoekveld

**Klaar als…**

- [x] Resultaten verschijnen terwijl je typt
- [x] In het Network-tabblad zie je niet bij elke letter een nieuw verzoek

---

## Module 8: Mijn lijst

### Stap 30: Gedeelde state

**Doel:** State delen tussen componenten en pagina's.

**Opdracht:**

- Maak een bestand `src/lib/state/my-list.svelte.ts` dat een lijst met opgeslagen items beheert.
- Het bestand heeft functies om iets toe te voegen, te verwijderen en te controleren of iets al in de lijst staat.

Deze stap is opgedeeld in kleine stukjes. Doe ze in volgorde en test na elk stukje.

**30a: Eerst lezen**

- Lees in de docs hoe je state deelt tussen bestanden, en waarom je een `$state`-variabele niet zomaar kunt exporteren en opnieuw toewijzen.

<details>
<summary>💡 Hint</summary>

- Runes (`$state`) werken ook in bestanden die eindigen op `.svelte.ts`.
- Docs: https://svelte.dev/docs/svelte/$state#Passing-state-across-modules

</details>

- [x] Je kunt in eigen woorden uitleggen waarom het exporteren van een gewone `let` met `$state` niet werkt

**30b: Het bestand en de lege lijst**

- Maak `src/lib/state/my-list.svelte.ts` met een lege lijst in `$state`, op een manier die je kunt delen.

<details>
<summary>💡 Hint</summary>

- Welk type heeft één item in de lijst? Je hebt al een type voor wat een kaartje nodig heeft. Kijk in `src/lib/types/`.
- Kies één manier uit de docs (een object of een class) en blijf daarbij.

</details>

- [x] Het bestand bestaat en er staan geen fouten in de editor

**30c: Controleren of iets in de lijst staat**

- Schrijf een functie die zegt of een item al in de lijst staat.

<details>
<summary>💡 Hint</summary>

- Is een `id` alleen genoeg? Kan een film hetzelfde `id` hebben als een serie?
- Zoek op de array-methode `some`.

</details>

- [x] De functie geeft `true` of `false` terug

**30d: Toevoegen en verwijderen**

- Schrijf een functie om iets toe te voegen en een functie om iets te verwijderen.

<details>
<summary>💡 Hint</summary>

- Wat moet er gebeuren als iets al in de lijst staat en je het nog een keer toevoegt? Je functie uit 30c kan helpen.
- Om te verwijderen kun je kijken naar `filter`. Werkt dat ook als je state een `const` is?

</details>

- [x] Je kunt een item niet twee keer toevoegen

**30e: Testen**

- Importeer je bestand tijdelijk in een pagina en probeer je functies uit, bijvoorbeeld met een testknop en een `console.log`.

<details>
<summary>💡 Hint</summary>

- Toon ook het aantal items op de pagina. Verandert dat getal meteen als je op de knop klikt?
- Haal de testcode weer weg als het werkt. In stap 31 maak je de echte knop.

</details>

**Klaar als…**

- [x] Je kunt het bestand importeren in een component zonder fouten
- [x] Toevoegen en verwijderen werken, en de pagina reageert er meteen op

---

### Stap 31: De knop "+ Mijn lijst"

**Doel:** Gedeelde state gebruiken vanuit meerdere plekken.

**Opdracht:**

- Voeg een knop toe op de detailpagina (en eventueel op de kaart) die een item toevoegt of verwijdert.
- De knop toont "+ Mijn lijst" of "✓ In mijn lijst".

<details>
<summary>💡 Hint</summary>

- De tekst van de knop hangt af van je gedeelde state. Welke rune past daarbij?
- Staat de knop op een kaart die een link is? Zoek op `event.preventDefault()`. Is het netter om de knop buiten de link te plaatsen?

</details>

**Klaar als…**

- [x] De knop wisselt goed
- [x] Voeg je iets toe op de detailpagina, dan ziet de kaart op de homepage het ook

---

### Stap 32: Bewaren in de browser

**Doel:** Data bewaren na een refresh, en leren wat SSR betekent.

**Opdracht:**

- Zorg dat je lijst bewaard blijft als je de pagina ververst.

Deze stap is opgedeeld in kleine stukjes. Doe ze in volgorde en test na elk stukje.

**32a: Eerst lezen**

- Lees op MDN hoe `localStorage` werkt, en wat SSR (server-side rendering) betekent in SvelteKit.

<details>
<summary>💡 Hint</summary>

- `localStorage` kan alleen tekst opslaan. Zoek op `JSON.stringify` en `JSON.parse`.
- Docs: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
- Docs: https://svelte.dev/docs/kit/page-options#ssr

</details>

- [x] Je kunt in eigen woorden uitleggen waarom je code op twee plekken draait: op de server én in de browser

**32b: Een localStorage-helper**

- Maak in `src/lib/helpers/` een helper met twee functies: één om een waarde op te slaan onder een sleutel en één om die weer op te halen. De helper weet niets van je lijst. Hij werkt voor elke soort data.

<details>
<summary>💡 Hint</summary>

- Het omzetten naar tekst en weer terug (`JSON.stringify` en `JSON.parse`) hoort in de helper, zodat de rest van je code daar niets mee te maken heeft.
- Je ophaalfunctie krijgt een standaardwaarde mee. Wanneer geef je die terug?
  - als de code op de server draait (`browser` uit `$app/env`)
  - als `getItem` niets vindt: wat geeft het dan terug?
  - als de tekst geen geldige JSON is: wat doet `JSON.parse` met `"hallo"`? Zoek op `try...catch`.
- Hoe zorg je dat je ophaalfunctie het juiste type teruggeeft? Zoek op TypeScript generics.
- Docs: https://svelte.dev/docs/kit/$app-env

</details>

- [x] Je kunt de helper in een pagina importeren zonder fouten, en hij crasht niet op de server

**32c: Opslaan**

- Gebruik je helper om de lijst op te slaan zodra hij verandert.

<details>
<summary>💡 Hint</summary>

- Welke methodes in je class veranderen de lijst? Daar moet het opslaan gebeuren.
- Je kunt ook `$effect` gebruiken. Lees in de docs waar een `$effect` mag staan, en of dat in een `.svelte.ts`-bestand zomaar werkt. Wanneer moet je `$effect` juist **niet** gebruiken?
- Docs: https://svelte.dev/docs/svelte/$effect

</details>

- [x] In DevTools (tabblad Application → Local Storage) zie je je lijst staan als tekst

**32d: Inladen**

- Gebruik je helper om de opgeslagen lijst in te lezen als beginwaarde.

<details>
<summary>💡 Hint</summary>

- Gebruik één sleutelnaam en zet die niet op twee plekken als losse tekst neer.
- Test de randgevallen: verwijder de waarde in DevTools, of verander hem in iets onzinnigs, en ververs dan de pagina.

</details>

- [x] Na een refresh staat je lijst er nog
- [x] Met een lege of kapotte waarde start je app gewoon met een lege lijst

**32e: Testen**

- Voeg een paar films en series toe, ververs de pagina en kijk overal rond: de detailpagina, de kaarten op de homepage en de console.

<details>
<summary>💡 Hint</summary>

- De server weet niets van je `localStorage`. Zie je direct na het laden heel even de verkeerde knoptekst? Waarom gebeurt dat? (Je hoeft dit nog niet op te lossen.)

</details>

**Klaar als…**

- [x] Na een refresh staat alles nog in je lijst
- [x] Er staan geen fouten in de terminal of de browserconsole

---

### Stap 33: De pagina Mijn lijst

**Doel:** Alles samenbrengen.

**Opdracht:**

- Maak `/my-list` met al je opgeslagen films en series in een grid.
- Toon een melding als de lijst leeg is.

<details>
<summary>💡 Hint</summary>

- Heeft deze pagina een load-functie nodig, of komt alle data uit je gedeelde state?
- Kun je de grid uit je zoekpagina hergebruiken? Misschien is het tijd voor een `MediaGrid`-component.

</details>

**Klaar als…**

- [x] Mijn lijst toont je opgeslagen items
- [x] Verwijder je een item, dan verdwijnt het meteen

---

## Module 9: Afwerken

### Stap 34: Responsive

**Doel:** Je site goed laten werken op mobiel.

**Opdracht:**

- Test je site op mobiel formaat en los alles op wat er lelijk of kapot uitziet.

<details>
<summary>💡 Hint</summary>

- Gebruik de _device toolbar_ in Chrome DevTools.
- Tailwind werkt **mobile-first**: classes zonder prefix gelden voor kleine schermen, en `md:` en `lg:` voor grotere.
- Waar loop je meestal tegenaan? De navbar, de hero-tekst en de detailpagina.
- Heb je de carousel-pijltjes op mobiel nodig, of veegt iedereen daar toch?

</details>

**Klaar als…**

- [x] Alles werkt op een schermbreedte van 375px

---

### Stap 35: Toegankelijkheid

**Doel:** Je site bruikbaar maken voor iedereen.

**Opdracht:**

- Navigeer door je hele site met alleen het toetsenbord (Tab, Enter).
- Draai een Lighthouse-test (tabblad Lighthouse in Chrome DevTools) en verbeter je Accessibility-score.

<details>
<summary>💡 Hint</summary>

- Svelte geeft al waarschuwingen over toegankelijkheid in je editor en terminal. Lees ze!
- Zie je waar de focus is? Zoek op Tailwind `focus-visible:`.
- Knoppen met alleen een icoon hebben een `aria-label` nodig.
- Tab door een carousel: kom je ook op kaarten die buiten beeld staan, en schuift de carousel dan mee?

</details>

**Klaar als…**

- [x] Je Lighthouse Accessibility-score is 90 of hoger

---

## Module 10: Verder bouwen (bonus)

### Stap 36: Een pagina per acteur

**Doel:** Een nieuwe detailpagina bouwen met alles wat je al kent.

**Opdracht:**

- Maak een pagina `/person/[id]` met foto, naam, geboortedatum en biografie van een acteur.
- Toon daaronder de films en series waarin die persoon speelde.
- Maak de ActorCards op de detailpagina's klikbaar, zodat ze naar deze pagina linken.

<details>
<summary>💡 Hint</summary>

- Zoek in de docs op het endpoint `person/{person_id}`. Met `append_to_response` haal je in één request ook `combined_credits` op.
- `combined_credits` bevat films én series door elkaar, net als `search/multi`. Welke helper had je ook alweer om er `MediaItem`s van te maken?
- Je hebt al een param matcher voor ids. Kun je die hergebruiken?
- Sommige acteurs hebben honderden credits. Sorteer ze (bijvoorbeeld op populariteit) en toon er een beperkt aantal.
- Een ActorCard klikbaar maken: denk aan hoe je de hele MediaCard klikbaar hebt gemaakt, zonder een `<a>` om alles heen te zetten.

</details>

**Klaar als…**

- [ ] `/person/287` toont Brad Pitt met foto en biografie
- [ ] Je ziet zijn bekendste films en series, en die zijn klikbaar
- [ ] Vanaf de cast op een film- of seriepagina kom je op de acteurspagina
- [ ] Een onbekend id geeft je nette 404-pagina

---

### Stap 37: Seizoenen en afleveringen

**Doel:** Werken met geneste routes en meerdere route-parameters.

**Opdracht:**

- Toon op de seriepagina een lijst met seizoenen.
- Maak een pagina `/serie/[id]/season/[number]` met alle afleveringen van dat seizoen: titel, nummer, beschrijving en een still (screenshot).

<details>
<summary>💡 Hint</summary>

- De seizoenen zitten al in de response van `tv/{series_id}` (het veld `seasons`). Daar hoef je niets extra's voor op te halen.
- Voor de afleveringen zoek je in de docs op `tv/{series_id}/season/{season_number}`.
- Een map in een map (`serie/[id=id]/season/[number]`) geeft je twee params. Hoe heten ze in je load-functie?
- Seizoen `0` bestaat soms: dat zijn de "Specials". Werkt je param matcher daarmee?
- Je hebt nu op twee pagina's dezelfde serie-informatie nodig. Zou een `+layout.server.ts` in `serie/[id=id]` je dubbel werk besparen?

</details>

**Klaar als…**

- [ ] Op de seriepagina zie je alle seizoenen, met poster en aantal afleveringen
- [ ] Klik je op een seizoen, dan zie je de afleveringen
- [ ] Je kunt terug naar de serie
- [ ] Een seizoen dat niet bestaat geeft een 404

---

### Stap 38: Meer laden

**Doel:** Extra data ophalen zonder de pagina te herladen.

**Opdracht:**

- Maak per genre een pagina (bijvoorbeeld `/movies/genre/[id]`) met een grid van films.
- Zet onder het grid een knop "Meer laden" die de volgende pagina van TMDB eronder plakt.

<details>
<summary>💡 Hint</summary>

- TMDB geeft per keer 20 resultaten. Met de query-parameter `page` vraag je de volgende 20 op. In de response staan ook `page` en `total_pages`.
- Je TMDB-token mag niet naar de browser. Hoe haal je vanuit de browser toch data op? Kijk naar een `+server.ts` (een API-route) in de docs: https://svelte.dev/docs/kit/routing#server
- De eerste pagina laad je gewoon in je load-functie. De volgende pagina's plak je er in de browser achteraan. Waar bewaar je die lijst, zodat de nieuwe items erbij komen?
- Wat moet de knop doen terwijl hij aan het laden is? En als er geen pagina's meer zijn?
- Kan dezelfde film twee keer in je lijst komen? Wat zegt Svelte dan over je keyed `{#each}`?
- Extra: maak er "infinite scroll" van met een `IntersectionObserver` in een _attachment_ (`{@attach}`).

</details>

**Klaar als…**

- [ ] Een genrepagina toont de eerste 20 films
- [ ] "Meer laden" voegt er 20 aan toe zonder de pagina te herladen
- [ ] Tijdens het laden kun je niet nog een keer klikken
- [ ] Op de laatste pagina verdwijnt de knop

---

### Stap 39: Filteren en sorteren

**Doel:** Filters in de URL bewaren, zodat je ze kunt delen.

**Opdracht:**

- Voeg op je genrepagina filters toe: een jaartal en een sortering (populair, best beoordeeld, nieuwste).
- Een gefilterde pagina heeft een eigen URL, zoals `/movies/genre/28?year=2020&sort=vote_average.desc`.

<details>
<summary>💡 Hint</summary>

- Zoek in de docs op het endpoint `discover/movie`. Kijk naar `with_genres`, `primary_release_year` en `sort_by`.
- Je hebt bij zoeken al gezien dat een `<form method="GET">` invoer in de URL zet. Dat werkt ook met een `<select>`.
- Valideer wat er in de URL staat: wat gebeurt er als iemand `?sort=hack` intypt?
- Sorteer je op beoordeling, dan krijg je films met één stem en een 10. Kijk naar `vote_count.gte`.
- Werkt "Meer laden" uit stap 38 nog met je filters? En wat gebeurt er met de al geladen items als je een filter verandert?
- Extra: laat de filters direct werken als je iets kiest, zonder op een knop te drukken.

</details>

**Klaar als…**

- [ ] Je kunt filteren op jaar en sorteren op drie manieren
- [ ] De filters staan in de URL, en die URL werkt ook in een nieuw tabblad
- [ ] Een ongeldige waarde in de URL laat de pagina niet crashen
- [ ] "Meer laden" houdt rekening met je filters

---

### Stap 40: Animaties

**Doel:** Je app tot leven brengen met Svelte's ingebouwde transities.

**Opdracht:**

- Laat items in Mijn lijst netjes verdwijnen als je ze verwijdert, en laat de rest soepel opschuiven.
- Voeg minstens één andere animatie toe, bijvoorbeeld bij het openen van de beschrijving op een MediaCard of bij het inladen van extra items.

<details>
<summary>💡 Hint</summary>

- Lees de docs over `transition:`, `in:` en `out:`: https://svelte.dev/docs/svelte/transition
- Voor het opschuiven van de overgebleven items heb je `animate:` nodig: https://svelte.dev/docs/svelte/animate. Daarvoor moet je `{#each}` een key hebben.
- Kijk in `svelte/transition` welke transities er al zijn (`fade`, `fly`, `scale`…) en in `svelte/easing` voor de snelheidscurves.
- Animaties zijn niet voor iedereen fijn. Svelte houdt zelf geen rekening met `prefers-reduced-motion`. Hoe zorg je dat de animaties dan uit gaan?
- Een transitie speelt standaard niet af bij de eerste render. Lees wat `|global` en de optie `intro` doen als je dat wél wilt.

</details>

**Klaar als…**

- [ ] Een verwijderd item verdwijnt met een animatie, en de rest schuift soepel op
- [ ] Er is minstens één andere animatie
- [ ] Met "verminderde beweging" aan zijn de animaties uit

---

## Module 11: Afronden

### Stap 41: Controleren en bouwen

**Doel:** Je app klaarmaken voor productie.

**Opdracht:**

- Zorg dat `pnpm check`, `pnpm lint` en `pnpm build` zonder fouten draaien.
- Bekijk de gebouwde versie met `pnpm preview`.

<details>
<summary>💡 Hint</summary>

- `pnpm format` lost de meeste lint-problemen automatisch op.
- Lees foutmeldingen van onder naar boven. Vaak staat de echte oorzaak onderaan.
- Ruim `test-api.js` uit stap 3 op als je hem niet meer nodig hebt.

</details>

**Klaar als…**

- [ ] Alle drie de commando's slagen
- [ ] De preview werkt net als in development

---

### Stap 42 (bonus): Online zetten

**Doel:** Je werk laten zien aan de wereld.

**Opdracht:**

- Zet je project op GitHub en deploy het naar Vercel of Netlify.

<details>
<summary>💡 Hint</summary>

- Je project gebruikt `adapter-auto`. Lees wat die doet.
- Je `.env` staat (terecht) niet op GitHub. Waar stel je `TMDB_TOKEN` dan in bij je hostingprovider?
- Docs: https://svelte.dev/docs/kit/adapters

</details>

**Klaar als…**

- [ ] Je hebt een live URL die je kunt delen 🎉

---

## 🏁 Klaar!

Gefeliciteerd! Je hebt een complete SvelteKit-app gebouwd, van de eerste route tot een app die online staat. Bedenk nu zelf wat je nog wilt bouwen: je weet hoe het moet. 🍿

# Oefencursussen

Losse cursussen naast de Netflix-app, elk gericht op één onderwerp dat in de hoofdcursus lastig bleek. Elke cursus heeft een eigen README, lege functies (of in cursus 1: functies met een fout) en tests die van rood naar groen moeten.

| #   | Cursus                                              | Starten                 | Waarom                                                     |
| --- | --------------------------------------------------- | ----------------------- | ---------------------------------------------------------- |
| 1   | [Debuggen en zelf controleren](debugging/)          | `pnpm exercises:debug`  | Een vaste werkwijze als je vastloopt, in plaats van gokken |
| 2   | [Arrays en callbacks](js-arrays/)                   | `pnpm exercises:arrays` | `map`, `filter`, `find`, sorteren, `Set`, destructuring    |
| 3   | [TypeScript-types](ts-types/)                       | `pnpm exercises:types`  | Types schrijven, combineren, generics en typefouten lezen  |
| 4   | [Classes, gedeelde state en helpers](shared-state/) | `pnpm exercises:state`  | Van concreet voorbeeld naar class, `$state` en helper      |
| 5   | [SvelteKit-bouwstenen](sveltekit/)                  | `pnpm exercises:kit`    | async/await, URL's, load-functies, fouten en timers        |

Volg ze bij voorkeur in deze volgorde. Begin met cursus 1: de werkwijze die je daar leert, gebruik je in alle andere cursussen.

Alleen één stap draaien? Zet het stapnummer erachter, bijvoorbeeld `pnpm exercises:arrays 03`.

Liever visueel? Zet `--ui` erachter, bijvoorbeeld `pnpm exercises:debug --ui`. Er opent een dashboard in de browser met per stap rode en groene tests, de foutmelding en je code ernaast. Ook dit dashboard ververst zodra je opslaat.

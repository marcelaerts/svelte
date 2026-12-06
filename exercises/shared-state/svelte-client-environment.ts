import type { Environment } from 'vitest/runtime';

// Je hoeft dit bestand niet aan te passen.
// Laat Vitest de oefeningen compileren zoals de browser ze krijgt, zodat $effect echt draait.
// Er is geen echte browser: localStorage bestaat hier dus niet, net als op de server.
export default {
  name: 'svelte-client',
  viteEnvironment: 'client',
  setup: () => ({ teardown: () => {} })
} satisfies Environment;

import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vitest/config';

// Je hoeft dit bestand niet aan te passen.
// - svelte(): compileert runes ($state, $effect) in .svelte.ts- en .svelte.test.ts-bestanden.
// - conditions 'browser': laadt de browserversie van Svelte. Op de server draait $effect nooit.
// - svelte-client-environment.ts: compileert je code zoals voor de browser, niet voor de server.
export default defineConfig({
  plugins: [svelte()],
  resolve: { conditions: ['browser'] },
  test: { environment: './svelte-client-environment.ts' }
});

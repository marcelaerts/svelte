import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vitest/config';

// In deze cursus controleert Vitest ook de TYPES: na de gewone tests draait TypeScript (tsc)
// over alle bestanden. Een typefout in een test zie je als een rode test met `TS` ervoor,
// een typefout in een ander bestand als "Unhandled Source Error".

// Filter je op een stap (`pnpm exercises:types 03`), dan controleert tsc alleen de tests van
// die stap en de bestanden die ze importeren. Anders zie je ook de fouten van alle andere stappen.
const STEP_FILTERS = process.argv.slice(2).filter((arg) => /^\d{2}/.test(arg));

const getTsconfig = (): string => {
  if (STEP_FILTERS.length === 0) return './tsconfig.json';

  const folder = join(import.meta.dirname, 'node_modules');
  const path = join(folder, 'tsconfig.step.json');
  const include = STEP_FILTERS.map((filter) => `../${filter}*.test.ts`);

  mkdirSync(folder, { recursive: true });
  writeFileSync(path, JSON.stringify({ extends: '../tsconfig.json', include }));
  return path;
};

export default defineConfig({
  test: {
    typecheck: {
      enabled: true,
      include: ['**/*.test.ts'],
      tsconfig: getTsconfig()
    }
  }
});

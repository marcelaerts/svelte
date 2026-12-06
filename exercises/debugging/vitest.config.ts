import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Stap 6: Vitest laat ook TypeScript meekijken. Een typefout maakt de run dan rood.
    typecheck: {
      enabled: true,
      include: ['06-*.test.ts'],
      tsconfig: './tsconfig.json'
    }
  }
});

import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Lit needs its reactive accessors, so class fields must be compiled away as in the build.
  oxc: { target: 'es2021' },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
  },
});

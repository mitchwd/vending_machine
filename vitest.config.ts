import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8', // or 'istanbul'
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/main.ts'],
      reporter: ['text', 'html'],
    },
    projects: [
      {
        test: {
          name: 'unit',
          include: ['tests/**/*.spec.ts'],
          environment: 'node',
          globals: true,
        },
      },
      {
        test: {
          name: 'browser',
          include: ['tests/**/*.e2e.ts', 'tests/**/*.test.ts'],
          browser: {
            provider: playwright(),
            enabled: true,
            instances: [{ browser: 'chromium' }],
          },
          globals: true,
        },
      },
    ],
  },
});

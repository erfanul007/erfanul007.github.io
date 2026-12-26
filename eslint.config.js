import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  globalIgnores(['dist', '.astro', 'test-results', 'playwright-report']),
  { extends: [js.configs.recommended, tseslint.configs.recommended], files: ['**/*.ts'] },
);

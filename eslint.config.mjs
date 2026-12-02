// ESLint for the shared packages and the repo scripts. Each app has its own
// config (apps/web: Next.js rules, apps/mobile: Expo rules); ESLint uses the
// config closest to the file it checks.
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores([
    '**/node_modules/**',
    '**/dist/**',
    '**/.next/**',
    '**/.expo/**',
    '**/.turbo/**',
    'coverage/**',
    'packages/db/src/database.types.ts',
    'supabase/functions/**',
  ]),
  ...tseslint.configs.recommended,
  {
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
]);

import js from '@eslint/js'
import prettier from 'eslint-config-prettier'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import storybook from 'eslint-plugin-storybook'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

/*
 * Import boundaries from docs/CODE_STANDARS.md, section 2.
 * Code flows one way: shared → features → pages → app. Only `@/` imports are checked,
 * because any import that leaves a module must use the alias.
 */
const SEE_STANDARDS = 'See docs/CODE_STANDARS.md, section 2.'

const publicApiOnly = {
  regex: '^@/(?:(?:components|features|pages)/[^/]+|i18n)/',
  message: `Import the module through its index.ts, not its internal files. ${SEE_STANDARDS}`,
}

const notFromAppLayer = {
  regex: '^@/(?:App|routes|main)$',
  message: `Only the app layer may import App, routes or main. ${SEE_STANDARDS}`,
}

/** Rule options for one layer. Every layer keeps the public API check. */
const restrictImports = (...patterns) => ({
  'no-restricted-imports': ['error', { patterns: [publicApiOnly, ...patterns] }],
})

/** Files of one layer. Tests may cross layers (integration tests render whole routes). */
const layerFiles = (glob) => ({ files: [glob], ignores: ['**/*.test.{ts,tsx}'] })

export default defineConfig([
  globalIgnores(['dist', 'storybook-static', 'coverage', 'test-results', 'playwright-report']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      // TypeScript rules from docs/CODE_STANDARS.md, section 3
      tseslint.configs.strict,
      tseslint.configs.recommendedTypeChecked,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.browser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
      // No debug output (section 10). Warnings and errors are real diagnostics.
      'no-console': ['error', { allow: ['warn', 'error'] }],
    },
  },
  {
    files: ['**/*.stories.{ts,tsx}', '**/*.test.{ts,tsx}'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  // Import boundaries. A later block replaces the rule's options for its files,
  // so each layer block repeats the checks that still apply.
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: restrictImports(),
  },
  {
    ...layerFiles('src/{components,hooks,utils,i18n,types}/**/*.{ts,tsx}'),
    rules: restrictImports(notFromAppLayer, {
      regex: '^@/(?:pages|features)(?:/|$)',
      message: `Shared code must not import from pages or features. ${SEE_STANDARDS}`,
    }),
  },
  {
    ...layerFiles('src/features/**/*.{ts,tsx}'),
    rules: restrictImports(notFromAppLayer, {
      regex: '^@/(?:pages|features)(?:/|$)',
      message: `A feature must not import from pages or other features; use relative imports inside it. ${SEE_STANDARDS}`,
    }),
  },
  {
    ...layerFiles('src/pages/**/*.{ts,tsx}'),
    rules: restrictImports(notFromAppLayer, {
      regex: '^@/pages(?:/|$)',
      message: `A page must not import from other pages; use relative imports inside it. ${SEE_STANDARDS}`,
    }),
  },
  storybook.configs['flat/recommended'],
  prettier,
])

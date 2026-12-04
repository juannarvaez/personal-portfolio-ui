# Personal Portfolio UI

React 19 + TypeScript + Vite, with Tailwind CSS v4, Vitest, Testing Library and Storybook.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0` (required by Vite 8)
- npm (bundled with Node)

## Running the project

```bash
# 1. Clone the repository
git clone <repo-url>
cd personal-portfolio-ui

# 2. Install dependencies (also sets up the Husky hooks)
npm install

# 3. Download the headless Chromium that the Storybook tests run in (once per machine)
npx playwright install chromium

# 4. Start the development server
npm run dev
```

The app is available at http://localhost:5173.

### Production build

```bash
npm run build     # outputs the dist/ folder
npm run preview   # serves dist/ at http://localhost:4173
```

### Tests and Storybook

```bash
npm run test:run  # runs every test once: unit tests (jsdom) and stories (Chromium + axe)
npm run storybook # opens Storybook at http://localhost:6006
```

Every story is also an accessibility test: Vitest renders it in Chromium and runs axe, and a
violation fails the run. Use the toolbar in Storybook to switch the components' language.

## Scripts

| Command                   | What it does                           |
| ------------------------- | -------------------------------------- |
| `npm run dev`             | Development server                     |
| `npm run build`           | Type-check + production build          |
| `npm run preview`         | Serves the build locally               |
| `npm test`                | Vitest in watch mode                   |
| `npm run test:run`        | Every test once (unit + stories)       |
| `npm run test:unit`       | Unit and integration tests (jsdom)     |
| `npm run test:storybook`  | Stories in Chromium, checked with axe  |
| `npm run test:coverage`   | Unit tests with a coverage report      |
| `npm run test:e2e`        | Build + Playwright smoke and axe tests |
| `npm run check`           | Everything to run before a PR          |
| `npm run storybook`       | Storybook at http://localhost:6006     |
| `npm run build-storybook` | Static Storybook build                 |
| `npm run lint`            | ESLint                                 |
| `npm run format`          | Prettier (also sorts Tailwind classes) |
| `npm run typecheck`       | Type-check only                        |

## Conventions

- Alias `@/` → `src/` (e.g. `import { Button } from '@/components/Button'`).
- Each component lives in its own folder: `Component.tsx`, `Component.test.tsx`, `Component.stories.tsx`, `index.ts`.
- Husky + lint-staged run ESLint and Prettier on staged files before each commit.
- Documentation (comments, JSDoc, README) is written in English.

## Typography

Self-hosted variable fonts via Fontsource, loaded in `src/index.css`:

| Family          | Use                        | Class          |
| --------------- | -------------------------- | -------------- |
| Fraunces        | Headings, quotes, brand    | `font-display` |
| Instrument Sans | Reading and UI (default)   | `font-sans`    |
| JetBrains Mono  | Labels, metadata, controls | `font-mono`    |

The type scale (`text-h1` … `text-control`) is defined in the `@theme` block of `src/index.css`. Each token is a
complete text style, family included, so one class is enough (`<p className="text-label">`).
Token names are classes, not HTML elements: `<label>` is still only for form fields.

## Color

The palette is defined in the `@theme` block of `src/index.css` (`bg-accent`,
`text-text-primary`, `bg-glass-plate`, ...). Tailwind's default palette is removed, so only these
tokens exist, plus `white` and `black` for glass effects. Token names mirror the Figma variables
(`text/primary` → `text-text-primary`). Always use the token, never the raw hex; in custom CSS
use `var(--color-accent)` or `--theme(--color-accent)`.

| Group      | Tokens                                                                                       |
| ---------- | -------------------------------------------------------------------------------------------- |
| Brand / bg | `accent`, `accent-bright/soft/mist`, `brand-navy`, `surface-mist/paper/white`                |
| Text       | `text-primary`, `text-secondary`, `text-muted`, `text-on-accent`                             |
| Glass      | `glass-card` 18%, `glass-control` 22%, `glass-panel` 40%, `glass-plate` 66%, `glass-rim` 60% |
| Borders    | `border-control`, `border-hairline`                                                          |
| Status     | `status-success`, `status-warning`, `status-danger`                                          |

Usage rules are documented next to the tokens in `src/index.css`.

## Notes

- TypeScript is pinned to `~6.0` because `typescript-eslint` does not support TypeScript 7 yet.

## Internationalization (EN / ES)

The site ships in English and Spanish with a small, dependency-free setup in `src/i18n/`:

- Copy used by one page lives next to it, with both languages side by side:
  `pages/home/home.i18n.ts` exports `homeTexts: Localized<HomeTexts>`. English defines the shape,
  so a missing or extra Spanish key fails the type-check. Read it with
  `const t = useTexts(homeTexts)`.
- Copy shared across modules (the language switch) lives in `locales/en.ts` and `locales/es.ts`,
  read with `const { dictionary } = useI18n()`.
- Text that includes data is a function that handles plurals
  (`body: (count: number) => ...`), never a string with a hardcoded number.
- `LocaleProvider` (mounted in `App.tsx`) picks the initial locale from localStorage, then the
  browser language, then English. It persists changes and keeps `<html lang>` in sync.

To add copy, add the key to the English object, then the TypeScript error in the Spanish one tells
you where its translation goes. The full rules are in section 6 of
[docs/CODE_STANDARS.md](docs/CODE_STANDARS.md).

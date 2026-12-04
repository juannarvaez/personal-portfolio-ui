# 5. Accessibility tests run on every Storybook story

Date: 2026-12-03 · Status: Accepted

## Context

The project targets WCAG 2.2 AA (standards, section 7). `@storybook/addon-a11y` already showed
axe results in the Storybook UI, but nothing failed when a component broke a rule, so violations
could ship unnoticed.

## Options

1. **jest-axe in the unit tests.** Runs in jsdom, which has no layout or real CSS, so color
   contrast and many visual rules cannot be checked.
2. **Storybook test runner.** Real browser, but a separate tool that needs a running Storybook.
3. **`@storybook/addon-vitest`.** Every story becomes a Vitest test that renders in headless
   Chromium (Playwright) and runs axe, in the same run as the unit tests.
4. **Manual checks only.** No tooling, but easy to skip.

## Decision

Option 3, with `a11y: { test: 'error' }` in `.storybook/preview.tsx`: a violation fails
`npm run test:storybook`, which is part of `npm run test:run` and `npm run check`. Manual keyboard,
zoom and screen reader checks stay required for UI changes (section 7).

## Consequences

- Every component state with a story is checked by axe on each run; the run takes a few extra
  seconds.
- Each machine needs the headless Chromium once: `npx playwright install chromium`.
- axe cannot measure contrast over glass, gradients or photos; it reports those as "needs
  review", not as failures. Contrast on glass still needs a manual check.
- Pages have no stories, so their accessibility is covered by the end-to-end tests with
  `@axe-core/playwright`.

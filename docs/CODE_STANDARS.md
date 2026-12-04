# Frontend Code Standards

> **Status:** Approved by the project owner on 2026-12-03. To change it, see
> [Changing these standards](#changing-these-standards).

Conventions for writing frontend code in this repository.

## Contents

1. [Scope and principles](#1-scope-and-principles)
2. [Project structure and naming](#2-project-structure-and-naming)
3. [TypeScript](#3-typescript)
4. [React components and hooks](#4-react-components-and-hooks)
5. [Styling](#5-styling)
6. [Internationalization](#6-internationalization)
7. [Accessibility](#7-accessibility)
8. [Testing](#8-testing)
9. [Storybook](#9-storybook)
10. [Comments and documentation](#10-comments-and-documentation)
11. [Git workflow](#11-git-workflow)

## 1. Scope and principles

These standards apply to all code under `src/`, including tests and Storybook stories. They are
written for developers and AI coding agents working in this repository.

### How to read the rules

Rule keywords follow [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119):

- **MUST** / **MUST NOT**: required, no exceptions.
- **SHOULD** / **SHOULD NOT**: the default. Deviate only with a good reason, and leave a short
  comment explaining it.
- **MAY**: optional. Use your judgment.

Each rule comes with a one-line _why_, so you can apply it to cases it does not cover.

### What tools own

Mechanical rules live in tool config, not in this document:

| Concern                             | Owner                                |
| ----------------------------------- | ------------------------------------ |
| Formatting and Tailwind class order | Prettier (`.prettierrc.json`)        |
| Lint rules (hooks, unused code)     | ESLint (`eslint.config.js`)          |
| Type checking                       | TypeScript (`tsconfig.app.json`)     |
| Pre-commit checks                   | Husky + lint-staged (`package.json`) |

If a rule in this document can be enforced by a tool, you SHOULD move it to the tool config and
remove it from here. _Why: a rule checked by a machine is never forgotten, and keeping it in two
places lets them drift apart._

### Existing code

- New code MUST follow these standards.
- Existing code SHOULD be brought in line when you touch it for another reason (boy scout rule).
- Cleanup of unrelated code SHOULD go in its own commit. _Why: it keeps feature diffs small and
  easy to review._

### Guiding principles

When no rule covers a case, fall back on these:

1. **Clarity over cleverness.** Pick the solution the next reader understands fastest.
2. **Follow existing patterns.** Consistency beats personal preference. If a pattern is wrong,
   change it everywhere instead of starting a second one.
3. **Accessible by default.** Keyboard, screen reader and reduced-motion support are part of
   "done", not extras.
4. **Keep code close to where it is used.** Move it to a shared folder only when a second consumer
   appears.

### Changing these standards

Changes to this document MUST be approved by the project owner.

## 2. Project structure and naming

The project uses a light feature-based structure: each page owns its code, generic code lives in
shared folders, and a `features/` folder appears only when two or more pages share a domain. It
adapts [Bulletproof React](https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md)
and [Robin Wieruch's guide](https://www.robinwieruch.de/react-folder-structure/) so the structure
can grow in small steps.

### Folder layout

```text
src/
├── assets/        Static files (images, fonts)
├── components/    Shared, generic UI (Button, Card, Modal…)
├── features/      Domain code used by 2+ pages (create when needed)
├── hooks/         Shared hooks (create when needed)
├── i18n/          Locale provider, hook and dictionaries
├── pages/         One folder per route
│   └── home/
│       ├── components/   Components used only by this page
│       ├── constants/
│       ├── hooks/
│       ├── Home.tsx
│       ├── Home.test.tsx
│       └── index.ts
├── test/          Test setup and helpers
├── types/         Types used by 2+ modules (create when needed)
├── utils/         Shared pure functions
├── App.tsx        App shell
├── main.tsx       Entry point
└── routes.tsx     Route table
```

- Inside a page or feature, you SHOULD create only the segments you need: `components/`, `hooks/`,
  `constants/`, `utils/` and a `types.ts` file. _Why: empty folders add noise and suggest
  structure that does not exist._
- Folders SHOULD NOT be nested more than 4 levels below `src/`. _Why: deep trees are hard to
  navigate and usually mean a folder is doing too much._
- Tests and stories MUST live next to the file they cover. _Why: when the code moves or is
  deleted, its tests and stories go with it._

### Where code goes

New code starts in the narrowest place that uses it:

| Who uses it                                    | Where it goes                         |
| ---------------------------------------------- | ------------------------------------- |
| One component                                  | Same file, or that component's folder |
| One page                                       | `pages/<page>/`                       |
| 2+ pages, tied to a domain (copy, data, rules) | `features/<feature>/`                 |
| Anyone, no domain knowledge                    | `components/`, `hooks/` or `utils/`   |

Types follow their own table; see [Shared types](#shared-types).

- Code MUST start in the narrowest scope that uses it, and move up only when a second consumer
  appears. _Why: sharing too early creates abstractions shaped by a single use case._
- When code moves up, it MUST be moved, not copied. _Why: two copies drift apart and both need
  fixing._
- `components/` MUST stay generic: no page-specific copy or data. Shared components get text and
  data through props or from `i18n/`. _Why: a shared component that knows about one page cannot be
  reused._
- Page-local components MAY be single files (`pages/home/components/ContactModal.tsx`). Once one
  gets its own test, story or helper files, it MUST become a folder, like a shared component.

### Shared types

A type starts next to the code that uses it. When a second module needs it, it moves to
`src/types/`:

| Who uses the type                                       | Where it goes            |
| ------------------------------------------------------- | ------------------------ |
| One file                                                | That file                |
| Several files of one module                             | That module's `types.ts` |
| 2+ modules                                              | `types/<topic>.ts`       |
| TypeScript itself (`*.svg` modules, `window`, env vars) | `types/<topic>.d.ts`     |

```text
src/types/
├── recommendation.ts   Domain types used by 2+ modules
├── utility.ts          Generic helpers (ValueOf<T>)
└── env.d.ts            Global declarations (import.meta.env)
```

- `types/` MUST contain only types: no constants, functions or classes. _Why: types are erased at
  build time, so importing them never adds code to a bundle, no matter how many modules use them._
- Files in `types/` MUST be grouped by topic, one file per topic. You MUST NOT create a single
  file with every type (`types/index.ts`, `types/common.ts`). _Why: a catch-all file becomes a
  junk drawer that every module imports, so every change touches all of them._
- Import each file directly: `import type { ValueOf } from '@/types/utility'`. Like `utils/`,
  `types/` has no `index.ts`.
- A module's own API types stay with the module, even when other modules use them:
  - Props and their parts (`ButtonProps`, `SegmentedOption`) and hook options
    (`LiquidGlassOptions`) stay next to the component or hook and go out through its `index.ts`
    (see [section 3](#3-typescript)).
  - Types derived from a value stay next to that value: `Locale` next to `LOCALES`, `Texts` next
    to the English dictionary.

  _Why: these types change when the module changes; keeping them together means one edit, not
  two._

- Enum-like values (`as const` arrays, see [section 3](#3-typescript)) are runtime code, so they
  cannot go in `types/`. The array lives in a `<topic>.constants.ts` of the module that owns it,
  with its type derived next to it. If other modules need only the type, not the values, a plain
  union in `types/` is enough.

### Dependency rules

Code flows in one direction:

```text
shared             →   features   →   pages   →   app
components/, hooks/,                              App.tsx, routes.tsx,
utils/, i18n/, types/,                            main.tsx
assets/
```

- A module MUST import only from its own layer or the layers to its left.
- Shared folders MUST NOT import from `features/` or `pages/`.
- A feature MUST NOT import from another feature, and a page MUST NOT import from another page.
  Combine them in the layer above instead. _Why: imports between siblings tie them together, so
  changing one breaks the other._
- If two pages need the same code, it MUST move to `features/` or a shared folder.
- Tests MAY import from any layer, but MUST still go through public APIs. _Why: integration tests
  render whole routes, so they need the app layer._

ESLint enforces these rules and the public API rule below for `@/` imports (`no-restricted-imports`
in `eslint.config.js`). It does not check relative imports, so code review MUST catch relative
paths that leave a module.

### Imports and public API

- Each module folder (a component, page, feature, or shared module such as `i18n/`) MUST have an
  `index.ts` that lists its public exports by name. _Why: it is the folder's contract; anything
  not exported there is internal and can change freely._
- Code outside a module MUST import through its `index.ts`, never from its internal files.
- Inside the same module, imports SHOULD be relative (`./components/ContactModal`). Relative
  imports MUST NOT leave the module; everything outside it MUST use the `@/` alias. _Why: a
  relative path signals "internal", and the alias keeps boundaries visible to ESLint._
- You MUST NOT use `export *` or aggregating barrels that re-export several modules (such as
  `components/index.ts`). _Why: Vite loads every file a barrel points to, even when only one export
  is used ([Vite performance guide](https://vite.dev/guide/performance))._
- Segment folders (`components/`, `hooks/`, `constants/`) MUST NOT have their own `index.ts`.
  _Why: one public entry per module is enough, and extra ones invite import cycles._

```ts
// ✅ Through the module's public API
import { Button } from '@/components/Button'

// ❌ Into another module's internals
import { RecommendationCard } from '@/pages/recommendations/components/RecommendationCard'

// ❌ Aggregating barrel
import { Button, Card } from '@/components'
```

### Naming

| What                          | Convention                        | Example                                 |
| ----------------------------- | --------------------------------- | --------------------------------------- |
| Component file and its folder | PascalCase, same as the component | `components/Button/Button.tsx`          |
| Test and story                | Covered file name + suffix        | `Button.test.tsx`, `Button.stories.tsx` |
| Hook                          | camelCase, starts with `use`      | `useConstellationLines.ts`              |
| Utility                       | camelCase                         | `formatDate.ts`                         |
| Constants                     | `<topic>.constants.ts`            | `contact.constants.ts`                  |
| Types shared within a module  | `types.ts`                        | `pages/home/types.ts`                   |
| Types used by 2+ modules      | `types/<topic>.ts`, camelCase     | `types/recommendation.ts`               |
| Global type declarations      | `types/<topic>.d.ts`              | `types/env.d.ts`                        |
| Page and feature folders      | kebab-case                        | `pages/home/`, `features/decision-log/` |
| Segment folders               | lowercase, plural                 | `components/`, `hooks/`, `constants/`   |
| Public API                    | `index.ts`                        | `components/Button/index.ts`            |

- File and folder names MUST follow this table. _Why: the name alone tells what a file is, so the
  repo can be searched by pattern._
- To change only the letter case of a name (`button.tsx` → `Button.tsx`), you MUST use `git mv`.
  _Why: macOS ignores letter case, so git may miss the rename and the build then fails on Linux._

## 3. TypeScript

### Already enforced by tools

For reference only; the config files are the source of truth.

- **Compiler** (`tsconfig.app.json`): `strict` and `noUncheckedIndexedAccess` are on. Type-only
  imports must use `import type` (`verbatimModuleSyntax`). Enums and other syntax that emits
  runtime code are not allowed (`erasableSyntaxOnly`).
- **Lint** (`eslint.config.js`, typescript-eslint `strict` + `recommendedTypeChecked`): no `any`,
  no non-null assertions (`!`), no `@ts-ignore` (use `@ts-expect-error` with a reason), no
  floating promises, and `interface` for object types (`consistent-type-definitions`).

These settings MUST NOT be turned off, globally or per file, without the project owner's approval.

### Types

- Object shapes and props use `interface`. Unions, derived types (`Omit`, `Pick`) and function
  types use `type`.
- You SHOULD NOT use type assertions (`value as Type`). Narrow the type with a check instead, or
  use `satisfies` to validate a value against a type. `as const` is fine. _Why: an assertion
  silences the compiler instead of proving the type is right._
- Use `unknown` for values whose type you do not know yet, and narrow before use.
- Use string literal unions instead of enums. When you also need the values at runtime, derive the
  type from an `as const` array:

  ```ts
  export const LOCALES = ['en', 'es'] as const
  export type Locale = (typeof LOCALES)[number] // 'en' | 'es'
  ```

- Let TypeScript infer local variables and component return types. Exported hooks and utilities
  SHOULD declare their return type. _Why: the return type is the function's contract; declaring
  it makes an accidental change fail where the function is written, not at every caller._
- A component's props interface MUST be named `<Component>Props` and exported next to the
  component. _Why: callers can reuse or extend the props without redeclaring them._
- Types live next to the code that uses them. Types shared within a module go in its `types.ts`,
  and types used by 2+ modules go in `src/types/` (see
  [Shared types](#shared-types)).

### Naming

| What                             | Convention                      | Example                           |
| -------------------------------- | ------------------------------- | --------------------------------- |
| Types, interfaces and components | PascalCase                      | `Locale`, `ButtonProps`, `Button` |
| Props interface                  | `<Component>Props`              | `ButtonProps`                     |
| Variables and functions          | camelCase                       | `formatMonthYear`, `openModal`    |
| Hooks                            | camelCase, `use` prefix         | `useI18n`                         |
| Booleans                         | `is`, `has`, `can` or `should`  | `isOpen`, `hasPhoto`              |
| Generic type parameters          | `T`, or `T` + a name if several | `T`, `TItem`, `TValue`            |
| Config constants (module level)  | CONSTANT_CASE                   | `LINKEDIN_URL`, `SWIPE_THRESHOLD` |
| Content and data constants       | camelCase                       | `releases`, `sectionPreviews`     |

- Module-level constants MUST be named by their role:
  - **Config** is a fixed value that tunes behavior or points somewhere: a URL, a storage key, a
    limit, a tuning number or a small options object (`THUMB_LENS`). It uses CONSTANT_CASE.
  - **Content and data** is what the UI shows or iterates over: lists, dictionaries and
    class-name strings. It uses camelCase.

  _Why: the case tells you whether you are tuning behavior or editing content._

- Boolean props that mirror a native HTML attribute keep its name (`disabled`, `checked`).

## 4. React components and hooks

### Components

- Components MUST be function declarations with named exports (`export function Button() {}`).
  _Why: named exports keep one name per component across the codebase and fit the public API rule
  in section 2._
- A file MUST export only one component. Small private components used only in that file MAY
  live in it.
- Props SHOULD be destructured in the function signature, with their defaults there.
- A component that renders a native element SHOULD accept that element's attributes
  (`extends ButtonHTMLAttributes<HTMLButtonElement>`) and pass the rest (`...props`) to it,
  merging `className` and `style`. _Why: callers can add `aria-*`, `data-*` and handlers without
  the component listing each one._
- A `<button>` MUST set `type`, and `'button'` is the default. _Why: inside a form, a button
  without a type submits it._
- You MUST NOT use `forwardRef`. In React 19, `ref` is a regular prop.

### Component API

- By default, named parts are props (`title`, `description`) and the main content is `children`.
- When a component collects many optional regions, or its layout changes with each use, it SHOULD
  become a compound component (`<Tabs.List>`, `<Tabs.Panel>`) that shares state through context.
  _Why: past that point, more props make the component harder to use than composing parts._
- Interactive components SHOULD be controlled: they take the value and a change callback
  (`open` + `onClose`, `index` + `onIndexChange`). They MAY also offer an uncontrolled default
  (`defaultChecked`). _Why: the parent decides where the state lives (see [State](#state))._
- Callback props are named `on<Event>` (`onClose`). Functions inside a component that handle an
  event are named `handle<Event>` (`handleClose`). _Why: the name tells you whether a function
  comes in from outside or is implemented here._

### State

Put state in the first place on this list that works:

1. Local `useState` in the component that uses it (`useReducer` if updates depend on each other).
2. The closest common parent, when siblings need the same state.
3. Context, only for app-wide state such as the locale.
4. The URL (search params), for state a visitor expects to keep on reload or share in a link:
   filters, the open modal, the selected tab.

- State that a visitor would expect to survive a reload or share MUST live in the URL
  (`/?modal=decision-log`, `/recommendations?filter=led-by-me`). _Why: links can point straight
  to it, and the back button works as expected._
- Opening something that feels like a new view (a modal) SHOULD add a history entry, so Back
  closes it. Refining the current view (a filter) SHOULD replace the entry, so Back leaves the
  page. See `useModalParam` and `useFilterParam`.
- Values that can be computed from props or state MUST be computed during render, not stored in
  state. _Why: a second copy of the same data gets out of sync._
- Adding a state management library MUST be approved by the project owner.

### Effects

Follow [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect):

- Effects MUST only sync with something outside React: DOM measurement, subscriptions, timers,
  `localStorage`, `document`.
- Responses to user actions MUST go in event handlers, not in effects.
- An effect that subscribes to or starts something MUST return a cleanup function.
- `useLayoutEffect` SHOULD be used only to measure or change the DOM before the browser paints
  (as `useConstellationLines` does).

### Memoization

The project uses [React Compiler](https://react.dev/learn/react-compiler/introduction). At build
time, it memoizes components, hooks, values, functions and JSX.

- You MUST NOT add `useMemo`, `useCallback` or `memo` for performance. _Why: the compiler
  already memoizes, more precisely than code written by hand, and it works out the dependencies
  itself, so a missing dependency cannot leave a stale value._
- You MAY use `useMemo` or `useCallback` when an effect must not run again unless a value really
  changes (a subscription, a fetch). First try to move the value inside the effect. If you still
  need it, leave a comment saying why. _Why: the compiler's memoization is a heuristic
  optimization. When correctness depends on a stable reference, the code must say so explicitly._
- Components and hooks MUST follow the [Rules of React](https://react.dev/reference/rules): render
  is pure, props and state are never mutated, and refs are not read during render. Errors from
  `eslint-plugin-react-hooks` MUST be fixed, not disabled. _Why: by default, the compiler
  silently skips any component it cannot compile, and the component loses its optimization._
- The build fails when the compiler cannot compile a component (`panicThreshold: 'all_errors'` in
  `vite.config.ts`). ESLint catches most of these cases first, but not all: for example, an inline
  function as a default prop value (`format = (v) => …`). Move such functions to module level.
- The `"use no memo"` directive MAY be used only while debugging, to check whether a bug comes from
  the compiler. If it has to stay (for example, for an incompatible library), it MUST have a
  comment with the reason.

### Lists and conditional rendering

- `key` MUST be a stable id from the data. An index key MAY be used only for a static list that
  never reorders, filters or inserts items. _Why: with index keys, React mixes up the state of
  items when the list changes._
- The left side of `&&` in JSX MUST be a boolean. _Why: `count && <Badge />` renders `0` when
  the count is zero._ Use `count > 0 && …` or a ternary.

### Custom hooks

- Extract a custom hook when logic with state or effects is reused, or when it makes a component
  much easier to read (`useConstellationLines`).
- A hook that returns more than two values SHOULD return an object, not an array. _Why: callers
  pick values by name and can skip the ones they do not need._

### Routes and errors

- The root route MUST have an `errorElement` that shows a friendly page with a link home. _Why:
  a visitor should never see a broken screen._
- Every route except the landing page (`/`) MUST be lazy-loaded with React Router's `lazy`.
  _Why: the first visit downloads only the landing page._ The root route sets
  `hydrateFallbackElement`, shown while a lazy page downloads on a direct visit.

```tsx
{
  path: 'recommendations',
  lazy: async () => {
    const { Recommendations } = await import('@/pages/recommendations')
    return { Component: Recommendations }
  },
}
```

## 5. Styling

### Approach

- Styles MUST be written as Tailwind CSS utility classes. Do not add CSS modules, CSS-in-JS or
  other stylesheets. _Why: one styling method keeps styles readable in place and consistent._
- The `style` prop MAY be used only for values computed at runtime (measured positions, CSS
  variables set from JS, as `useLiquidGlass` does).
- Layouts MUST be mobile-first: base classes target small screens, and `md:`, `lg:` and `xl:`
  add the changes for larger ones.

### Design tokens

- Design tokens (colors, typography) MUST be defined in the `@theme` block of `src/index.css`.
  Their names mirror the Figma variables. It is the only place where raw values such as hex codes
  appear. _Why: Figma is the source of truth, and `@theme` also exposes each token as a CSS
  variable (`var(--color-accent)`)._
- A token whose value reads a variable set on each element (such as `var(--float-seed)` in
  `--animate-float`) MUST go in a `@theme inline` block. _Why: a regular `@theme` variable is
  resolved on `:root`, where the per-element variable does not exist._
- The color usage rules (one primary button per view, long text on `glass-plate`, and so on) live
  next to the tokens in `src/index.css`, and components MUST follow them.
- Components MUST use color tokens only. The one exception is `white` and `black` with opacity
  (`bg-white/20`, `rgb(0_0_0/0.3)` inside a shadow) for glass highlights and shadows. Tailwind's
  default palette (`slate`, `gray`…) is removed from the theme, so those classes do not exist.
- Text MUST use the typography utilities defined in `src/index.css` (`text-h1` … `text-control`),
  not raw sizes and weights. _Why: they are the type scale from Figma._
- Story decorators MAY use raw colors to fake a background scene for glass components.

### Class names

- Combine classes with `cn()` from `@/utils/cn` (clsx + tailwind-merge). Put the `className` prop
  last. You MUST NOT build class strings with template literals. _Why: `cn()` resolves conflicts,
  so a caller's `px-4` reliably replaces the component's `px-8`._

  ```tsx
  <button className={cn(baseClasses, variantClasses[variant], isActive && 'ring-2', className)} />
  ```

- You SHOULD NOT use the important modifier (`absolute!`). With `cn()`, the caller's class
  already wins.
- When you add a custom utility to `src/index.css`, you MUST register it in the tailwind-merge
  config of `cn()`. _Why: otherwise tailwind-merge can mistake `text-label` for a text color and
  drop one of them._
- Long class lists SHOULD be an array grouped by purpose, with a short comment per group (see
  `Button`).
- Variants MUST be a typed `Record<Variant, string>` per dimension (variant, size). _Why:
  TypeScript then forces every variant to have classes._ Adding a variants library (cva,
  tailwind-variants) MUST be approved by the project owner.
- Class lists shared by several components MUST live in one module (such as `components/glass/`),
  not be copied.

### Arbitrary values and custom CSS

- Arbitrary values (`shadow-[…]`, `ease-[…]`) MAY be used for one-off effects. A value used in
  two or more places MUST become a token in `@theme` or a custom utility. _Why: a repeated magic
  value drifts apart the first time someone edits only one copy._
- Custom CSS MUST live in `src/index.css`: as an `@utility` for reusable classes (`glass-rim`,
  `text-h1`), or in `@layer base` for element defaults.

## 6. Internationalization

The site supports English (`en`, the default) and Spanish (`es`), with a custom, fully typed i18n
module in `src/i18n/`.

### Text

- All user-visible text MUST come from a dictionary, including `alt`, `aria-label`, `title` and
  placeholder text. Proper names (people, companies) and code-like values (version numbers) are
  exempt. _Why: any hardcoded string is a missing translation._
- Copy used by one page or feature MUST live next to it, in `<module>.i18n.ts`, with both languages
  side by side. Copy used across modules (the language switch, shared labels) lives in
  `src/i18n/locales/`. _Why: it follows the "where code goes" rule in section 2, and seeing both
  languages together keeps them in sync._
- English defines the shape of the texts. The Spanish texts are typed against it, so a missing or
  extra key fails to compile.

```ts
// pages/home/home.i18n.ts
import type { Localized } from '@/i18n'

const en = {
  tagline: 'I turn engineering strategy into shipped work.',
  decisionCount: (count: number) => (count === 1 ? '1 decision' : `${count} decisions`),
}

export const homeTexts: Localized<typeof en> = {
  en,
  es: {
    tagline: 'Convierto la estrategia de ingeniería en trabajo entregado.',
    decisionCount: (count) => (count === 1 ? '1 decisión' : `${count} decisiones`),
  },
}

// pages/home/Home.tsx
const t = useTexts(homeTexts)
t.decisionCount(decisions.length)
```

- Text that includes data MUST be a typed function (`(count: number) => string`) that handles
  plural forms, never a string with a hardcoded number or one built by concatenation. _Why: word
  order and plurals change between languages._
- Language-neutral data (dates, versions, companies) lives in constants and points to its copy by
  id, as `decisionLog.constants.ts` does. Copy MUST NOT be duplicated per language in constants.
- Dates, numbers and lists MUST be formatted with `Intl` and the active locale, as
  `formatMonthYear` does.

### Choosing the language

- The language is picked from the visitor's stored choice, then the browser language, then
  English. It is saved in `localStorage`.
- The language is a viewer preference, so it is an exception to the URL rule in section 4: links
  MUST NOT carry the language. _Why: a shared link should open in the reader's language, not the
  sender's._
- `<html lang>` MUST always match the active language. `LocaleProvider` does this.

### Library

- The project uses its own i18n module, with no library. Moving to one (i18next, Lingui) is only
  considered when the site needs more than three languages or a translation service, and MUST be
  approved by the project owner.

## 7. Accessibility

The target is [WCAG 2.2](https://www.w3.org/TR/WCAG22/) level AA. Every UI change MUST meet it.

### Semantics and keyboard

- Native elements MUST come first: `<button>` for actions, links for navigation, headings in
  order with one `<h1>` per page, and landmarks (`<main>`, `<nav>`). Use ARIA only when no native
  element fits. _Why: native elements bring keyboard and screen reader support for free._
- Every interactive element MUST work with the keyboard alone and show a visible focus style
  (`focus-visible:`).
- Icon-only controls MUST have an accessible name (`IconButton` requires a `label`).
- Meaningful images MUST have `alt` text from the dictionary. Decorative images and SVGs MUST use
  `alt=""` or `aria-hidden="true"`.
- Dialogs MUST use the shared `Modal`, which moves focus in, keeps it inside, closes on Esc and
  returns focus on close. _Why: focus handling is easy to get wrong when rebuilt._
- Changes that happen without moving focus (a new carousel slide, a filtered result count) SHOULD
  be announced with `aria-live="polite"`.
- Interactive targets MUST be at least 24×24 px, and SHOULD be 44×44 px on touch layouts.

### Color and contrast

- Text MUST have a contrast ratio of at least 4.5:1, or 3:1 for large text, UI components and
  focus indicators. The ratio of each text token is documented next to it in `src/index.css`.
- Color MUST NOT be the only signal. States, selection and errors also need a word or an icon.

### User preferences

- **Reduced motion:** every animation and transition MUST have a `motion-reduce:` version without
  movement (no sliding, scaling or floating). Fades and color changes may stay.
- **Reduced transparency:** glass surfaces MUST turn solid under the `solid-glass:` variant (a
  custom variant in `src/index.css`). It applies when the visitor asks for reduced transparency
  or more contrast, or when the browser cannot blur the backdrop. The glass tokens (`bg-glass-*`)
  turn solid on their own; glass made with raw white or black (`bg-black/20`) MUST add a
  `solid-glass:` class with its solid color. Only Chromium supports
  `prefers-reduced-transparency` today, so that part is a progressive enhancement.
- **More contrast:** glass turns solid (see above), the `glass-rim` becomes a solid border with
  3:1 contrast, and secondary and muted text use the main ink. These live in `src/index.css`;
  anything else that needs strengthening MUST use `contrast-more:`.
- **Zoom:** the layout MUST work at 200% zoom and at 320 px wide without horizontal scrolling.

### Checks

- **Automated:** every story runs axe through `@storybook/addon-vitest` with
  `a11y: { test: 'error' }`, so a violation fails the test run.
- **Manual,** before a UI change is done:
  - **Keyboard only:** reach and operate every control with Tab, Shift+Tab, Enter, Space and the
    arrow keys. Esc closes overlays, and focus is never lost.
  - **Zoom to 200%:** nothing overlaps, gets cut off or needs horizontal scrolling.
  - **Screen reader, for new interactive components:** check with VoiceOver (Cmd+F5 on macOS) that
    name, role and state are announced correctly.

## 8. Testing

| Kind                   | Tools                                    | Where                            |
| ---------------------- | ---------------------------------------- | -------------------------------- |
| Unit and integration   | Vitest, Testing Library, jsdom           | `*.test.tsx` next to the code    |
| Accessibility          | Storybook + axe (see section 7)          | `*.stories.tsx`                  |
| End-to-end smoke tests | Playwright, against the production build | `e2e/*.spec.ts` at the repo root |

### What to test

- Every shared component, hook with logic, utility and page MUST have tests for its behavior:
  what the user sees and does. Page-local components are covered by their page's tests.
- Tests MUST be added or updated in the same change as the code they cover.
- A bug fix SHOULD start with a test that reproduces the bug. _Why: it proves the fix and keeps
  the bug from coming back._
- Coverage is reported (`npm run test:coverage`) but is not a gate. Use the report to find
  untested behavior, not to reach a number. _Why: a coverage target pushes people to test
  internals just to raise it._

### How to write tests

- Tests MUST check behavior, not implementation: act like a user and assert on what they see.
  Do not assert on internal state, class names or which hooks were called. _Why: tests that
  follow the implementation break on every refactor, even when nothing is wrong._
- Find elements in this order: `getByRole` (with `name`), `getByLabelText`, `getByText`, and
  `getByTestId` only as a last resort. _Why: roles are how assistive technology sees the page,
  so the tests also check accessibility._
- Simulate user actions with `const user = userEvent.setup()` at the start of the test, then
  `await user.click(…)`. You SHOULD NOT use `fireEvent`, except for events a user cannot cause
  in jsdom (an image `error`, a dialog `cancel`), with a comment saying so.
- Mock only what is outside the app: network, time (`vi.useFakeTimers`) and browser APIs that
  jsdom lacks. You MUST NOT mock the project's own components or hooks. Use `vi.fn()` for
  callback props. _Why: mocking your own code means testing the mock._
- Tests that need the router or the locale SHOULD render through the shared helpers in
  `src/test/render.tsx`, which fix the locale (English by default) and return a `user`:
  `renderWithProviders(<Home />, { path: '/?modal=contact' })` for one page or component, and
  `renderApp({ path })` for the whole route tree. _Why: one place sets up providers, and results
  do not depend on the machine's language._
- Name tests in English and in the present tense: `describe('<Component>')`, then
  `it('<does something> when <condition>')`.

### End-to-end smoke tests

- A few Playwright tests (around 10 at most) cover the key flows against the production build:
  the home page loads, each modal opens, the language switches, recommendations open, and an
  unknown URL goes back home.
- They live in `e2e/` at the repo root, because they test the whole app, not one module.
  `npm run test:e2e` builds the app and runs them against `vite preview`.
- Pages have no stories, so `e2e/a11y.spec.ts` runs axe (`@axe-core/playwright`, WCAG 2.2 AA
  tags) on each page and on an open modal.
- Add an end-to-end test only for what jsdom cannot see: real CSS, lazy-loaded routes or the
  build itself. Everything else belongs in unit or integration tests. _Why: end-to-end tests are
  slow and fragile._

## 9. Storybook

- Every component in `src/components/` MUST have a `<Component>.stories.tsx` next to it. Pages
  and page-local components do not have stories.
- Stories show visual states: one story per variant and per meaningful state (disabled, long
  text, empty). Behavior is tested in `.test.tsx` (see section 8).
- A `play` function MAY be used only for behavior that needs a real browser, such as focus
  trapping or pointer gestures.
- Every story is also an accessibility test, so it MUST pass axe (see section 7).
- Stories follow the current format: CSF 3 with `satisfies Meta<typeof Component>`,
  `title: 'Components/<Name>'`, `tags: ['autodocs']`, default `args`, and `fn()` for callbacks.
- Story names describe the state in PascalCase: `Primary`, `Disabled`, `WithLongText`.
- Stories MAY use literal English text in `args`, because they do not ship to visitors.
- Glass components need something behind them to refract. They SHOULD pick a shared scene with
  `parameters: { backdrop: 'mist' | 'dark' | 'photo' }` (`.storybook/decorators.tsx`) instead of
  writing their own decorator.
- Every story is wrapped in `LocaleProvider`, and a toolbar control switches the language. A
  story MAY fix the language with `globals: { locale: 'es' }`.

## 10. Comments and documentation

### Language

- Code, comments, JSDoc, documentation, commit messages and pull requests MUST be in English.

### Comments

- Every exported component, hook and utility, and every prop of a shared component, MUST have a
  JSDoc comment. _Why: it shows up in the editor and in Storybook's docs, where it is read._
- Comments explain _why_, not _what_: decisions, workarounds and magic numbers. A workaround for
  a browser bug SHOULD link to the bug.
- You MUST NOT commit commented-out code or debug output (`console.log`). _Why: git keeps the old
  code, and debug output leaks into the browser console._
- A `TODO` MUST say what is missing and why, and SHOULD link to an issue.

### Documentation

- `README.md` covers setup, scripts and links to `docs/`. It MUST be updated when scripts or
  requirements change.
- Significant decisions MUST be recorded as an architecture decision record (ADR) in
  `docs/decisions/`. A decision is significant when it changes the architecture, adds or removes
  a dependency, or departs from these standards. _Why: a year from now, the code shows what was
  chosen, and the ADR shows why._
- ADRs are numbered and named `NNNN-short-title.md`. Once accepted, an ADR is not rewritten. A new
  ADR replaces it and marks the old one as superseded.

```md
# 2. Use React Compiler

Date: 2026-12-02 · Status: Accepted

## Context

What forces the decision.

## Options

1. …
2. …

## Decision

The chosen option and why.

## Consequences

What becomes easier or harder.
```

## 11. Git workflow

### Branches and pull requests

- `main` MUST always build and work. Nobody commits to it directly.
- Each change goes on a short-lived branch named `<type>/<short-description>`, using the commit
  types below (`feat/decision-log-url`, `fix/carousel-focus`).
- Every change reaches `main` through a pull request, merged with **squash merge**. The pull
  request title MUST follow the commit format below, because it becomes the commit on `main`.
- A pull request SHOULD cover one concern. Unrelated cleanup goes in its own pull request.
- The description says what changed and why, includes screenshots for UI changes, confirms the
  manual accessibility checks (section 7), and links any ADR. The pull request template
  (`.github/pull_request_template.md`) lists these items.

### Commit messages

Commits follow [Conventional Commits](https://www.conventionalcommits.org/), checked by a
commitlint `commit-msg` hook:

```text
<type>(<scope>): <description>

feat(home): open the decision log from the URL
fix(carousel): keep focus on the active slide
docs(standards): add the testing section
```

- **Types:** `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `style`, `chore`, `ci`, `build`.
- **Scope:** the module or area changed: `home`, `button`, `i18n`, `standards`, `deps`.
- **Description:** imperative mood, lowercase, no period at the end.
- The whole first line MUST be 72 characters at most.

The rules live in `commitlint.config.js`. The squash commit is created on GitHub, where the hook
does not run, so the pull request title MUST follow them too.

### Checks before a pull request

CI is not set up yet and will be defined later. Until then, run every check locally before
opening a pull request:

```bash
npm run check
```

It runs, in order: `typecheck`, `lint`, `format:check`, `test:run` (unit tests and stories) and
`test:e2e` (production build plus end-to-end tests). The pre-commit hook already runs ESLint and
Prettier on staged files.

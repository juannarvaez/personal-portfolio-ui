# 2. Use React Compiler

Date: 2026-12-03 · Status: Accepted

## Context

Without a compiler, every `useMemo`, `useCallback` and `memo` is a manual decision: when is it
needed, and are its dependencies right? Wrong answers cause either wasted renders or stale values.
React Compiler 1.0 is stable, `@vitejs/plugin-react` supports it, and the project already passes
the compiler's lint rules in `eslint-plugin-react-hooks`.

## Options

1. **React Compiler through Babel** (`@rolldown/plugin-babel` + `babel-plugin-react-compiler`).
   Stable. Adds three dev dependencies and a Babel step to the build.
2. **React Compiler in Rust** (`react({ compiler: true })`). One dependency and faster builds,
   but `@vitejs/plugin-react` marks it as experimental.
3. **No compiler; memoize by hand** only in a closed list of cases. No build changes, but every
   component needs the "should I memoize?" judgment.

## Decision

Option 1. The compiler memoizes every component and hook, so code does not use `useMemo`,
`useCallback` or `memo` for performance (standards, section 4). The build runs with
`panicThreshold: 'all_errors'`, so a component the compiler cannot handle fails the build
instead of silently losing its optimization.

## Consequences

- No manual memoization to write or review, and no dependency arrays to keep in sync for it.
- Components must follow the Rules of React; ESLint flags most violations, and the build flags
  the rest.
- The production bundle grows by about 6.5 kB gzipped (5%) for the memoization code, and a
  production build takes under a second longer (Babel runs on every component file).
- Moving to the Rust compiler later is a one-line change once it is stable.

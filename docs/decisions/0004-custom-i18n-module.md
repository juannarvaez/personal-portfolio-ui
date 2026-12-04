# 4. Custom, typed i18n module with colocated copy

Date: 2026-12-03 · Status: Accepted

## Context

The site ships in English and Spanish. All copy lived in two large files
(`src/i18n/locales/en.ts` and `es.ts`, about 300 lines each), far from the pages that use it, and
some text was hardcoded or built by concatenation (`'4 decisions'`, `` `${i + 1} ${t.of} ${total}` ``).

## Options

1. **i18next / react-i18next.** The most common library: namespaces, ICU plurals, lazy loading.
   String keys are not type-checked by default, and it adds a runtime dependency.
2. **Lingui.** Compile-time message extraction and ICU support, but it needs a build plugin and
   an extraction workflow.
3. **Own module.** `LocaleProvider` + `useI18n` for the active locale, and per-module copy files
   typed with `Localized<typeof en>`, read with `useTexts`.

## Decision

Option 3 (standards, section 6). Copy used by one page lives in `<page>.i18n.ts` with both
languages side by side; shared copy stays in `src/i18n/locales/`. English defines the shape, so
a missing or extra Spanish key fails to compile. Text with data is a typed function that handles
plurals.

## Consequences

- No runtime dependency, and every key and function argument is type-checked.
- Copy moves and gets deleted together with the page that uses it.
- Plurals are written by hand per language. English and Spanish only need singular/plural; a
  language with more forms would need `Intl.PluralRules`.
- No message extraction or translation service. Moving to a library is considered only for more
  than three languages or a translation service, with the owner's approval.

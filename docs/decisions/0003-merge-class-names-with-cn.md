# 3. Merge class names with cn()

Date: 2026-12-03 · Status: Accepted

## Context

Components combined classes with template literals (`${base} ${className}`). When a caller's
class set the same property as the component's (`absolute` against `relative`), the winner
depended on the order of the generated CSS, not on the order in the code. The code worked around
it with the important modifier (`absolute!`). `classnames` was installed but not used.

## Options

1. **Template literals**, as before. No dependencies, but conflicts stay unpredictable.
2. **clsx only.** Handles conditional classes, but does not resolve conflicts.
3. **`cn()` = clsx + tailwind-merge.** Conditional classes and conflict resolution: a later class
   replaces an earlier one that sets the same thing.

## Decision

Option 3, as `cn()` in `src/utils/cn.ts` (standards, section 5). Custom utilities from
`src/index.css` are registered in its tailwind-merge config, so `text-label` is read as a font
size, not a text color. `classnames` is removed.

## Consequences

- The `className` prop passed last always wins, so no important modifiers are needed.
- Adds about 10 kB gzipped to the bundle (133 → 143 kB), almost all of it tailwind-merge.
- Each new custom utility must be registered in `cn.ts`, or tailwind-merge may drop it.

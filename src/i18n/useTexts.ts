import type { Locale } from './config'
import { useI18n } from './useI18n'

/**
 * A module's copy in every supported language, side by side. English defines
 * the shape: `Localized<typeof en>` makes a missing or extra Spanish key fail
 * to compile.
 */
export type Localized<T> = Record<Locale, T>

/**
 * Copy for the active locale from a module's `*.i18n.ts` file
 * (`const t = useTexts(homeTexts)`). Must be used under `LocaleProvider`.
 */
export function useTexts<T>(texts: Localized<T>): T {
  const { locale } = useI18n()
  return texts[locale]
}

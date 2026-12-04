import { createContext } from 'react'
import type { Texts } from './locales/en'
import type { Locale } from './config'

export interface LocaleContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  /** Shared copy for the active locale, e.g. `dictionary.languageSwitch.ariaLabel`. Page copy comes from `useTexts`. */
  dictionary: Texts
}

export const LocaleContext = createContext<LocaleContextValue | null>(null)

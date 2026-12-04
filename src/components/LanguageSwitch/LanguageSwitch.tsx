import { Switch, type SwitchProps } from '@/components/Switch'
import { useI18n } from '@/i18n'

export type LanguageSwitchProps = Omit<
  SwitchProps,
  'labels' | 'checked' | 'defaultChecked' | 'onCheckedChange' | 'aria-label'
>

/** EN / ES pill wired to the app locale. Must be used under `LocaleProvider`. */
export function LanguageSwitch(props: LanguageSwitchProps) {
  const { locale, setLocale, dictionary } = useI18n()

  return (
    <Switch
      labels={{ off: 'EN', on: 'ES' }}
      aria-label={dictionary.languageSwitch.ariaLabel}
      checked={locale === 'es'}
      onCheckedChange={(on) => setLocale(on ? 'es' : 'en')}
      {...props}
    />
  )
}

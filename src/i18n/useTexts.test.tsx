import { renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { LocaleProvider, useTexts, type Locale, type Localized } from '@/i18n'

const greetingTexts: Localized<{ hello: string; items: (count: number) => string }> = {
  en: { hello: 'Hello', items: (count) => (count === 1 ? '1 item' : `${count} items`) },
  es: { hello: 'Hola', items: (count) => (count === 1 ? '1 elemento' : `${count} elementos`) },
}

function wrapperFor(locale: Locale) {
  return ({ children }: { children: ReactNode }) => (
    <LocaleProvider initialLocale={locale}>{children}</LocaleProvider>
  )
}

describe('useTexts', () => {
  it('returns the copy for the active locale', () => {
    const { result: en } = renderHook(() => useTexts(greetingTexts), { wrapper: wrapperFor('en') })
    expect(en.current.hello).toBe('Hello')
    expect(en.current.items(3)).toBe('3 items')

    const { result: es } = renderHook(() => useTexts(greetingTexts), { wrapper: wrapperFor('es') })
    expect(es.current.hello).toBe('Hola')
    expect(es.current.items(1)).toBe('1 elemento')
  })

  it('throws outside a LocaleProvider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
    expect(() => renderHook(() => useTexts(greetingTexts))).toThrow(/LocaleProvider/)
    vi.restoreAllMocks()
  })
})

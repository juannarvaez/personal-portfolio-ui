import { screen } from '@testing-library/react'
import { renderApp } from '@/test/render'
import { detectLocale, LOCALE_STORAGE_KEY } from './config'
import { en } from './locales/en'
import { es } from './locales/es'

/** Collects every key path in a dictionary, e.g. `home.sections.contact.title`. */
function keyPaths(obj: object, prefix = ''): string[] {
  const entries: [string, unknown][] = Object.entries(obj)
  return entries.flatMap(([key, value]) =>
    typeof value === 'object' && value !== null
      ? keyPaths(value, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  )
}

afterEach(() => {
  localStorage.clear()
  vi.restoreAllMocks()
})

describe('i18n', () => {
  it('keeps the Spanish dictionary in sync with the English one', () => {
    expect(keyPaths(es)).toEqual(keyPaths(en))
  })

  it('switches the home copy to Spanish and back', async () => {
    const { user } = renderApp()

    expect(screen.getByRole('heading', { name: 'I play support. Teams win.' })).toBeInTheDocument()

    await user.click(screen.getByRole('switch'))
    expect(
      screen.getByRole('heading', { name: 'Juego de soporte. El equipo gana.' }),
    ).toBeInTheDocument()
    // The contact section card (h3), not the contact modal title that shares its copy
    expect(screen.getByRole('heading', { level: 3, name: 'Contacto' })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('es')
    expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('es')

    await user.click(screen.getByRole('switch'))
    expect(screen.getByRole('heading', { name: 'I play support. Teams win.' })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('en')
  })

  it('restores the stored locale on load', () => {
    renderApp({ locale: 'es' })
    expect(screen.getByRole('switch')).toBeChecked()
    expect(
      screen.getByText('Convierto la estrategia de ingeniería en trabajo entregado.'),
    ).toBeInTheDocument()
  })

  describe('detectLocale', () => {
    it('prefers the stored choice over the browser language', () => {
      localStorage.setItem(LOCALE_STORAGE_KEY, 'en')
      vi.spyOn(navigator, 'language', 'get').mockReturnValue('es-CO')
      expect(detectLocale()).toBe('en')
    })

    it('falls back to the browser language', () => {
      vi.spyOn(navigator, 'language', 'get').mockReturnValue('es-CO')
      expect(detectLocale()).toBe('es')
    })

    it('falls back to English for unsupported languages', () => {
      vi.spyOn(navigator, 'language', 'get').mockReturnValue('fr-FR')
      expect(detectLocale()).toBe('en')
    })
  })
})

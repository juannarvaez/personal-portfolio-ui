import { render, type RenderResult } from '@testing-library/react'
import userEvent, { type UserEvent } from '@testing-library/user-event'
import type { ReactElement } from 'react'
import { createMemoryRouter, RouterProvider, type DataRouter } from 'react-router'
import { LOCALE_STORAGE_KEY, LocaleProvider, type Locale } from '@/i18n'
import { routes } from '@/routes'

export interface RenderOptions {
  /** Fixed locale, so results never depend on the machine's language. Defaults to English. */
  locale?: Locale
  /** URL to start at, with any search params (`/?modal=contact`). Defaults to `/`. */
  path?: string
}

/** Testing Library's result, plus the router (to read or change the URL) and a `userEvent` instance. */
export type RenderWithRouterResult = RenderResult & { router: DataRouter; user: UserEvent }

/**
 * Renders a page or component the way the app does: under a `LocaleProvider`
 * and a data router mounted at `path`. Returns Testing Library's result plus
 * the router (to read or change the URL) and a `userEvent` instance.
 *
 * ```tsx
 * const { user, router } = renderWithProviders(<Home />, { path: '/?modal=contact' })
 * ```
 */
export function renderWithProviders(
  ui: ReactElement,
  { locale = 'en', path = '/' }: RenderOptions = {},
): RenderWithRouterResult {
  const { pathname } = new URL(path, 'http://localhost')
  const router = createMemoryRouter([{ path: pathname, element: ui }], { initialEntries: [path] })
  const user = userEvent.setup()
  const result = render(
    <LocaleProvider initialLocale={locale}>
      <RouterProvider router={router} />
    </LocaleProvider>,
  )
  return { ...result, router, user }
}

/**
 * Renders the whole app (the real route tree, layout and error page) at `path`.
 * The locale is stored first, as if the visitor had picked it, because the
 * app's own `LocaleProvider` reads it on load.
 */
export function renderApp({
  locale = 'en',
  path = '/',
}: RenderOptions = {}): RenderWithRouterResult {
  localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  const user = userEvent.setup()
  const result = render(<RouterProvider router={router} />)
  return { ...result, router, user }
}

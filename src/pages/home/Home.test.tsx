import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, MemoryRouter, RouterProvider } from 'react-router'
import { LocaleProvider } from '@/i18n'
import { Home } from './Home'

/** Renders Home in a data router, so a test can read and change the URL. */
function renderAt(path: string) {
  const router = createMemoryRouter([{ path: '/', element: <Home /> }], { initialEntries: [path] })
  render(
    <LocaleProvider initialLocale="en">
      <RouterProvider router={router} />
    </LocaleProvider>,
  )
  return router
}

describe('Home', () => {
  it('keeps the open modal in the URL, and Back closes it', async () => {
    const user = userEvent.setup()
    const router = renderAt('/')
    await user.click(screen.getByRole('button', { name: /^Contact/ }))
    expect(router.state.location.search).toBe('?modal=contact')
    expect(screen.getByRole('dialog', { name: 'Contact' })).toBeInTheDocument()

    await act(() => router.navigate(-1))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(router.state.location.search).toBe('')
  })

  it('opens a modal from a shared link and closes it without leaving the page', async () => {
    const user = userEvent.setup()
    const router = renderAt('/?modal=decision-log')
    const dialog = screen.getByRole('dialog', { name: 'Decision log' })

    await user.click(within(dialog).getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(router.state.location.search).toBe('')
    expect(router.state.historyAction).toBe('REPLACE')
  })

  it('ignores an unknown modal in the URL', () => {
    renderAt('/?modal=nope')
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('shows the live decision count and the location in the active language', () => {
    render(
      <LocaleProvider initialLocale="es">
        <MemoryRouter>
          <Home />
        </MemoryRouter>
      </LocaleProvider>,
    )
    expect(
      screen.getByRole('button', { name: /Registro de decisiones 4 decisiones/ }),
    ).toBeVisible()
    expect(
      screen.getAllByText('Cali, Colombia · UTC-5 · Remoto en horarios de EE. UU.')[0],
    ).toBeInTheDocument()
  })

  it('opens and closes the decision log from its card', async () => {
    render(
      <LocaleProvider initialLocale="en">
        <MemoryRouter>
          <Home />
        </MemoryRouter>
      </LocaleProvider>,
    )
    expect(screen.queryByRole('dialog')).toBeNull()

    await userEvent.click(screen.getByRole('button', { name: /Decision log/ }))
    const dialog = screen.getByRole('dialog', { name: 'Decision log' })
    expect(within(dialog).getAllByRole('listitem')).toHaveLength(4)
    expect(
      within(dialog).getByRole('heading', { name: 'Quality is a calendar decision.' }),
    ).toBeInTheDocument()

    await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('opens the changelog and switches to the work experience view', async () => {
    render(
      <LocaleProvider initialLocale="en">
        <MemoryRouter>
          <Home />
        </MemoryRouter>
      </LocaleProvider>,
    )

    await userEvent.click(screen.getByRole('button', { name: /Changelog/ }))
    const dialog = screen.getByRole('dialog', { name: 'Changelog' })
    const releases = within(dialog).getByRole('list', { name: 'Changelog' })
    expect(within(releases).getAllByRole('listitem')).toHaveLength(8)
    expect(within(releases).getByText('In progress')).toBeInTheDocument()

    await userEvent.click(within(dialog).getByRole('button', { name: 'Work experience' }))
    const experience = within(dialog).getByRole('list', { name: 'Work experience' })
    expect(within(experience).getByRole('heading', { name: 'Frontend Lead' })).toBeInTheDocument()
    expect(within(experience).getByText(/Nov 2025 – Present · Remote \(US\)/)).toBeInTheDocument()
  })

  it('opens how I play support with its four principles', async () => {
    render(
      <LocaleProvider initialLocale="en">
        <MemoryRouter>
          <Home />
        </MemoryRouter>
      </LocaleProvider>,
    )

    await userEvent.click(screen.getByRole('button', { name: /How I play support/ }))
    const dialog = screen.getByRole('dialog', { name: 'How I play support' })
    expect(within(dialog).getAllByRole('listitem')).toHaveLength(4)
    expect(
      within(dialog).getByRole('heading', { name: 'what I need from you' }),
    ).toBeInTheDocument()
  })

  it('opens the contact modal with LinkedIn and email links', async () => {
    render(
      <LocaleProvider initialLocale="en">
        <MemoryRouter>
          <Home />
        </MemoryRouter>
      </LocaleProvider>,
    )

    await userEvent.click(screen.getByRole('button', { name: /Contact/ }))
    const dialog = screen.getByRole('dialog', { name: 'Contact' })
    expect(within(dialog).getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/juan-c-narvaez-s/',
    )
    expect(within(dialog).getByRole('link', { name: /Send an email/ })).toHaveAttribute(
      'href',
      'mailto:juan.narvaez.sandoval@gmail.com',
    )
  })
})

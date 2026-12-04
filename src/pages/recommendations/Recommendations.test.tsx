import { screen, within } from '@testing-library/react'
import { renderWithProviders, type RenderOptions } from '@/test/render'
import { Recommendations } from './Recommendations'

function renderPage(options: RenderOptions = {}) {
  return renderWithProviders(<Recommendations />, { path: '/recommendations', ...options })
}

function activeSlide() {
  const slide = screen
    .getAllByRole('group', { hidden: true })
    .find(
      (group) =>
        group.getAttribute('aria-roledescription') === 'slide' &&
        group.getAttribute('aria-hidden') === 'false',
    )
  if (!slide) throw new Error('Expected an active slide')
  return slide
}

describe('Recommendations page', () => {
  it('starts on the newest recommendation', () => {
    renderPage()
    expect(
      screen.getByRole('heading', { level: 1, name: 'What teammates say' }),
    ).toBeInTheDocument()
    expect(
      within(activeSlide()).getByRole('heading', { name: 'Manuel Perche' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Previous recommendation' })).toBeDisabled()
  })

  it('moves to the next recommendation with the arrow', async () => {
    const { user } = renderPage()
    await user.click(screen.getByRole('button', { name: 'Next recommendation' }))
    expect(within(activeSlide()).getByRole('heading', { name: 'Ari Woods' })).toBeInTheDocument()
  })

  it('filters by relationship and starts over', async () => {
    const { user } = renderPage()
    await user.click(screen.getByRole('button', { name: 'Next recommendation' }))
    await user.click(screen.getByRole('button', { name: 'Clients 2' }))

    expect(
      screen
        .getAllByRole('group', { hidden: true })
        .filter((g) => g.getAttribute('aria-roledescription') === 'slide'),
    ).toHaveLength(2)
    expect(within(activeSlide()).getByRole('heading', { name: 'Felix Becker' })).toBeInTheDocument()
  })

  it('expands the full recommendation', async () => {
    const { user } = renderPage()
    const slide = activeSlide()
    const toggle = within(slide).getByRole('button', { name: 'Read full recommendation' })
    expect(within(slide).queryByText(/I’d gladly work with Juan again/)).toBeNull()

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(within(slide).getByText(/I’d gladly work with Juan again/)).toBeInTheDocument()
  })

  it('renders in Spanish', () => {
    renderPage({ locale: 'es' })
    expect(
      screen.getByRole('heading', { level: 1, name: 'Lo que dice mi equipo' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Personas que lideré 3' })).toBeInTheDocument()
  })
  it('keeps the filter in the URL', async () => {
    const { user, router } = renderPage()
    await user.click(screen.getByRole('button', { name: 'People I led 3' }))
    expect(router.state.location.search).toBe('?filter=led-by-me')

    await user.click(screen.getByRole('button', { name: /^All/ }))
    expect(router.state.location.search).toBe('')
  })

  it('restores the filter from a shared link', () => {
    renderPage({ path: '/recommendations?filter=clients' })
    expect(screen.getByRole('button', { name: 'Clients 2' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(within(activeSlide()).getByRole('heading', { name: 'Felix Becker' })).toBeInTheDocument()
  })

  it('falls back to all recommendations for an unknown filter', () => {
    renderPage({ path: '/recommendations?filter=nope' })
    expect(screen.getByRole('button', { name: /^All/ })).toHaveAttribute('aria-pressed', 'true')
  })
})

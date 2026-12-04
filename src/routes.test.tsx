import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { routes } from '@/routes'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
  return router
}

function Broken(): never {
  throw new Error('Broken page')
}

describe('routes', () => {
  it('renders the home page at /', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: 'I play support. Teams win.' })).toBeInTheDocument()
  })

  it('lazy-loads the recommendations page', async () => {
    renderAt('/recommendations')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'What teammates say' }),
    ).toBeInTheDocument()
  })

  it('opens a home modal from the URL', () => {
    renderAt('/?modal=contact')
    expect(screen.getByRole('dialog', { name: 'Contact' })).toBeInTheDocument()
  })

  it('redirects unknown paths to /', async () => {
    const router = renderAt('/does-not-exist')
    expect(
      await screen.findByRole('heading', { name: 'I play support. Teams win.' }),
    ).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/')
  })

  it('shows the error page when a page throws', () => {
    // React and the error page both log the error; keep the test output clean
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
    const [root] = routes
    if (!root) throw new Error('Expected a root route')
    // The real root route (layout and error page) with a page that throws
    const router = createMemoryRouter([
      {
        path: root.path,
        element: root.element,
        errorElement: root.errorElement,
        children: [{ index: true, Component: Broken }],
      },
    ])
    render(<RouterProvider router={router} />)

    expect(screen.getByRole('heading', { level: 1, name: 'Something went wrong' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/')
    vi.restoreAllMocks()
  })
})

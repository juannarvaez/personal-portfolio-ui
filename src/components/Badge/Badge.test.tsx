import { render, screen } from '@testing-library/react'
import { Badge } from '@/components/Badge'

describe('Badge', () => {
  it('renders every item', () => {
    render(<Badge items={['v6.0-beta', 'Strategy & Execution', 'in progress']} />)
    expect(screen.getByText('v6.0-beta')).toBeInTheDocument()
    expect(screen.getByText('Strategy & Execution')).toBeInTheDocument()
    expect(screen.getByText('in progress')).toBeInTheDocument()
  })

  it('puts a hidden separator between items only', () => {
    const { container } = render(<Badge items={['a', 'b', 'c']} />)
    const separators = container.querySelectorAll('[aria-hidden="true"]')
    expect(separators).toHaveLength(2)
    separators.forEach((sep) => expect(sep).toHaveTextContent('·'))
  })

  it('renders no separator for a single item', () => {
    const { container } = render(<Badge items={['v6.0-beta']} />)
    expect(container.querySelector('[aria-hidden="true"]')).toBeNull()
  })
})

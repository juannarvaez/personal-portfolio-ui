import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Switch } from '@/components/Switch'

describe('Switch', () => {
  it('toggles when uncontrolled', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(<Switch aria-label="Dark mode" onCheckedChange={onCheckedChange} />)
    const sw = screen.getByRole('switch', { name: 'Dark mode' })

    expect(sw).toHaveAttribute('aria-checked', 'false')
    await user.click(sw)
    expect(sw).toHaveAttribute('aria-checked', 'true')
    expect(onCheckedChange).toHaveBeenCalledWith(true)
  })

  it('respects the controlled value', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(<Switch aria-label="Spanish" checked={false} onCheckedChange={onCheckedChange} />)
    const sw = screen.getByRole('switch')

    await user.click(sw)
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(sw).toHaveAttribute('aria-checked', 'false')
  })

  it('renders both labels', () => {
    render(<Switch aria-label="Spanish" labels={{ off: 'EN', on: 'ES' }} />)
    expect(screen.getByText('EN')).toBeInTheDocument()
    expect(screen.getByText('ES')).toBeInTheDocument()
  })

  it('toggles with the keyboard', async () => {
    const user = userEvent.setup()
    render(<Switch aria-label="Spanish" />)
    const sw = screen.getByRole('switch')
    sw.focus()
    await user.keyboard(' ')
    expect(sw).toHaveAttribute('aria-checked', 'true')
  })

  it('does not toggle when disabled', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(<Switch aria-label="Spanish" disabled onCheckedChange={onCheckedChange} />)
    await user.click(screen.getByRole('switch'))
    expect(onCheckedChange).not.toHaveBeenCalled()
  })
})

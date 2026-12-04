import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SegmentedControl } from '@/components/SegmentedControl'

const options = [
  { value: 'all', label: 'All', count: 13 },
  { value: 'peers', label: 'Peers', count: 4 },
] as const

describe('SegmentedControl', () => {
  it('marks only the selected option as pressed', () => {
    render(
      <SegmentedControl
        aria-label="Filter"
        options={[...options]}
        value="peers"
        onValueChange={() => {}}
      />,
    )
    expect(screen.getByRole('group', { name: 'Filter' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Peers 4' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'All 13' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('reports the clicked value', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <SegmentedControl
        aria-label="Filter"
        options={[...options]}
        value="all"
        onValueChange={onValueChange}
      />,
    )
    await user.click(screen.getByRole('button', { name: 'Peers 4' }))
    expect(onValueChange).toHaveBeenCalledWith('peers')
  })
})

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { IconButton } from '@/components/IconButton'

describe('IconButton', () => {
  it('is named by its label and clickable', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <IconButton label="Next" onClick={onClick}>
        →
      </IconButton>,
    )
    const button = screen.getByRole('button', { name: 'Next' })
    expect(button).toHaveAttribute('type', 'button')
    await user.click(button)
    expect(onClick).toHaveBeenCalledOnce()
  })
})

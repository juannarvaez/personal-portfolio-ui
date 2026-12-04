import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Modal } from '@/components/Modal'

describe('Modal', () => {
  it('renders nothing visible while closed', () => {
    render(
      <Modal open={false} onClose={() => {}} title="Decision log">
        Body
      </Modal>,
    )
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('opens as a named, described dialog with its content', () => {
    render(
      <Modal open onClose={() => {}} title="Decision log" description="Four calls" eyebrow="01">
        Body
      </Modal>,
    )
    const dialog = screen.getByRole('dialog', { name: 'Decision log' })
    expect(dialog).toHaveAccessibleDescription('Four calls')
    expect(screen.getByText('01')).toBeInTheDocument()
    expect(screen.getByText('Body')).toBeInTheDocument()
  })

  it('asks to close from the close button, Esc and the backdrop', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(
      <Modal open onClose={onClose} title="Decision log" closeLabel="Close">
        <p>Body</p>
      </Modal>,
    )
    const dialog = screen.getByRole('dialog')

    await user.click(screen.getByRole('button', { name: 'Close' }))
    // jsdom does not turn Esc into the dialog cancel event, so fire the event Esc produces
    fireEvent(dialog, new Event('cancel', { cancelable: true }))
    await user.click(dialog)
    expect(onClose).toHaveBeenCalledTimes(3)

    // Clicks inside the panel do not close it
    await user.click(screen.getByText('Body'))
    expect(onClose).toHaveBeenCalledTimes(3)
  })
})

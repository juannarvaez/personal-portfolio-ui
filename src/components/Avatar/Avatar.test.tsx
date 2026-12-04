import { fireEvent, render } from '@testing-library/react'
import { Avatar } from '@/components/Avatar'

describe('Avatar', () => {
  it('shows the initials of the first two words without a photo', () => {
    const { container } = render(<Avatar name="Juan David Fernandez Moreno" />)
    expect(container.firstElementChild).toHaveTextContent('JD')
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true')
  })

  it('shows the photo and falls back to the initials if it fails', () => {
    const { container } = render(<Avatar name="Ari Woods" src="https://example.com/ari.jpg" />)
    const img = container.querySelector('img')
    if (!img) throw new Error('Expected the photo to render')
    expect(img).toHaveAttribute('src', 'https://example.com/ari.jpg')

    fireEvent.error(img)
    expect(container.querySelector('img')).toBeNull()
    expect(container.firstElementChild).toHaveTextContent('AW')
  })
})

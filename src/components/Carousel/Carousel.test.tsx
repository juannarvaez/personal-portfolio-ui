import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Carousel } from '@/components/Carousel'

function Harness({ initial = 0 }: { initial?: number }) {
  const [index, setIndex] = useState(initial)
  return (
    <Carousel index={index} onIndexChange={setIndex} aria-label="Quotes">
      {/* Focusable content, like the real cards: the keys work while focus is inside */}
      <button type="button">First</button>
      <button type="button">Second</button>
      <button type="button">Third</button>
    </Carousel>
  )
}

const slides = () => screen.getAllByRole('group', { hidden: true })

function slideAt(index: number) {
  const slide = slides()[index]
  if (!slide) throw new Error(`Expected a slide at index ${index}`)
  return slide
}

describe('Carousel', () => {
  it('labels the region and every slide', () => {
    render(<Harness />)
    expect(screen.getByRole('region', { name: 'Quotes' })).toHaveAttribute(
      'aria-roledescription',
      'carousel',
    )
    expect(slides().map((s) => s.getAttribute('aria-label'))).toEqual(['1 / 3', '2 / 3', '3 / 3'])
  })

  it('exposes only the slide in focus', () => {
    render(<Harness initial={1} />)
    const [first, second, third] = [slideAt(0), slideAt(1), slideAt(2)]
    expect(second).toHaveAttribute('aria-hidden', 'false')
    expect(first).toHaveAttribute('aria-hidden', 'true')
    expect(third).toHaveAttribute('aria-hidden', 'true')
    expect(first.firstElementChild).toHaveAttribute('inert')
    expect(second.firstElementChild).not.toHaveAttribute('inert')
  })

  it('moves with the arrow keys, Home and End, clamped to the range', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    await user.tab()
    const active = () => slides().find((s) => s.getAttribute('aria-hidden') === 'false')

    await user.keyboard('{ArrowLeft}')
    expect(active()).toHaveTextContent('First')
    await user.keyboard('{ArrowRight}')
    expect(active()).toHaveTextContent('Second')
    await user.keyboard('{End}')
    expect(active()).toHaveTextContent('Third')
    await user.keyboard('{ArrowRight}')
    expect(active()).toHaveTextContent('Third')
    await user.keyboard('{Home}')
    expect(active()).toHaveTextContent('First')
  })

  it('brings the peeking slide into focus when clicked', async () => {
    const user = userEvent.setup()
    const onIndexChange = vi.fn()
    render(
      <Carousel index={0} onIndexChange={onIndexChange} aria-label="Quotes">
        <p>First</p>
        <p>Second</p>
      </Carousel>,
    )
    await user.click(slideAt(1))
    expect(onIndexChange).toHaveBeenCalledWith(1)
  })
})

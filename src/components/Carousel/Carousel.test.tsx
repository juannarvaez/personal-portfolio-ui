import { useState } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { Carousel } from '@/components/Carousel'

function Harness({ initial = 0 }: { initial?: number }) {
  const [index, setIndex] = useState(initial)
  return (
    <Carousel index={index} onIndexChange={setIndex} aria-label="Quotes">
      <p>First</p>
      <p>Second</p>
      <p>Third</p>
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

  it('moves with the arrow keys, Home and End, clamped to the range', () => {
    render(<Harness />)
    const region = screen.getByRole('region')
    const active = () => slides().find((s) => s.getAttribute('aria-hidden') === 'false')

    fireEvent.keyDown(region, { key: 'ArrowLeft' })
    expect(active()).toHaveTextContent('First')
    fireEvent.keyDown(region, { key: 'ArrowRight' })
    expect(active()).toHaveTextContent('Second')
    fireEvent.keyDown(region, { key: 'End' })
    expect(active()).toHaveTextContent('Third')
    fireEvent.keyDown(region, { key: 'ArrowRight' })
    expect(active()).toHaveTextContent('Third')
    fireEvent.keyDown(region, { key: 'Home' })
    expect(active()).toHaveTextContent('First')
  })

  it('brings the peeking slide into focus when clicked', () => {
    const onIndexChange = vi.fn()
    render(
      <Carousel index={0} onIndexChange={onIndexChange} aria-label="Quotes">
        <p>First</p>
        <p>Second</p>
      </Carousel>,
    )
    fireEvent.click(slideAt(1))
    expect(onIndexChange).toHaveBeenCalledWith(1)
  })
})

import {
  Children,
  isValidElement,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { cn } from '@/utils/cn'

export interface CarouselProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Index of the slide in focus. The carousel is controlled: render the controls yourself. */
  index: number
  /** Called with the requested index (already clamped to the slide range). */
  onIndexChange: (index: number) => void
  /** One child per slide. */
  children: ReactNode
  /** Accessible name of each slide, e.g. `(i, total) => \`${i + 1} of ${total}\``. */
  slideLabel?: (index: number, total: number) => string
  /** Accessible name of the whole carousel. */
  'aria-label': string
}

/** Horizontal distance (px) a touch has to travel to count as a swipe. */
const SWIPE_THRESHOLD = 48

// Defined here, not inline in the props: React Compiler cannot compile a
// component whose parameter defaults are inline functions.
const defaultSlideLabel = (i: number, total: number) => `${i + 1} / ${total}`

/**
 * Peek carousel: the slide in focus sits on the left and the next one peeks in
 * from the right, smaller and faded; slides already passed fade out.
 *
 * - Controlled (`index` / `onIndexChange`), so the arrows, counter and filters
 *   can live anywhere on the page.
 * - Arrow keys, Home and End move between slides while focus is inside it;
 *   touch swipes left/right; clicking the peeking slide brings it into focus.
 * - Only the slide in focus is reachable: the rest are `inert` and hidden from
 *   screen readers.
 *
 * Slide width is `--slide-w`: the full width minus a peek gutter, capped at
 * 52rem. The track's translate uses the same expression, and both resolve
 * `100%` against the track width, so they always line up.
 */
export function Carousel({
  index,
  onIndexChange,
  children,
  slideLabel = defaultSlideLabel,
  className = '',
  onKeyDown,
  ...props
}: CarouselProps) {
  const slides = Children.toArray(children)
  const total = slides.length
  const touchStartX = useRef<number | null>(null)

  const goTo = (next: number) => {
    const clamped = Math.min(Math.max(next, 0), total - 1)
    if (clamped !== index) onIndexChange(clamped)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    const target = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: total - 1 }[
      event.key
    ]
    if (target === undefined) return
    event.preventDefault()
    goTo(target)
  }

  // Touch only: mouse users have the arrows and can select text freely
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    touchStartX.current = event.pointerType === 'mouse' ? null : event.clientX
  }
  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return
    const delta = event.clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) >= SWIPE_THRESHOLD) goTo(delta < 0 ? index + 1 : index - 1)
  }

  return (
    <section
      aria-roledescription="carousel"
      className={cn('relative', className)}
      onKeyDown={handleKeyDown}
      {...props}
    >
      <div
        className={[
          'flex touch-pan-y items-center gap-6',
          '[--slide-w:min(100%_-_2.5rem,52rem)] md:[--slide-w:min(100%_-_10rem,52rem)]',
          'transition-[translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
        ].join(' ')}
        // Moves one slide width (+ the 1.5rem gap) per index
        style={
          {
            '--index': index,
            translate: 'calc(var(--index) * -1 * (var(--slide-w) + 1.5rem)) 0',
          } as CSSProperties
        }
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => (touchStartX.current = null)}
      >
        {slides.map((slide, i) => {
          const isActive = i === index
          const isNext = i === index + 1
          return (
            <div
              // Children.toArray gives every element a stable key (its own when it
              // has one), so filtering the slides keeps each wrapper with its slide
              key={isValidElement(slide) ? (slide.key ?? i) : i}
              role="group"
              aria-roledescription="slide"
              aria-label={slideLabel(i, total)}
              aria-hidden={!isActive}
              className={cn(
                'w-(--slide-w) shrink-0 origin-left',
                'transition-[scale,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                isActive && 'opacity-100',
                // i < index && 'scale-90',
                i > index && 'scale-75',
                isNext && 'cursor-pointer',
              )}
              onClick={isNext ? () => goTo(i) : undefined}
            >
              <div inert={!isActive}>{slide}</div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

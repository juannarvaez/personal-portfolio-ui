import { useLayoutEffect, useRef, type HTMLAttributes } from 'react'
import {
  blueGlassThumbClasses,
  onThumbTextClasses,
  THUMB_LENS,
  thumbGlideClasses,
  useLiquidGlass,
} from '@/components/glass'
import { cn } from '@/utils/cn'

export interface SegmentedOption<T extends string> {
  value: T
  label: string
  /** Optional count shown after the label in mono type (e.g. results per filter). */
  count?: number
}

export interface SegmentedControlProps<T extends string> extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange' | 'aria-label'
> {
  options: SegmentedOption<T>[]
  value: T
  onValueChange: (value: T) => void
  /** Accessible name of the group, e.g. "Filter by relationship". */
  'aria-label': string
}

/**
 * While the selected option is pressed the thumb stretches and turns into clear
 * glass, exactly like the Switch thumb. The selector reads "the group has a
 * pressed, selected button".
 */
const thumbPressedClasses = [
  'group-has-[[aria-pressed=true]:active]/segmented:scale-x-[1.18]',
  'group-has-[[aria-pressed=true]:active]/segmented:scale-y-[1.12]',
  'group-has-[[aria-pressed=true]:active]/segmented:bg-white/25',
  'group-has-[[aria-pressed=true]:active]/segmented:shadow-[inset_0_0_8px_rgb(255_255_255/0.6),inset_0_1px_1px_rgb(255_255_255/0.9),0_4px_12px_rgb(0_0_0/0.15)]',
  'motion-reduce:group-has-[[aria-pressed=true]:active]/segmented:scale-100',
].join(' ')

/**
 * Row of pill toggles where exactly one is selected, for filters and views.
 * The selection is the Switch's blue liquid glass thumb, gliding from option
 * to option; the rest are bare ink text that pick up control glass on hover.
 *
 * Selection is exposed with `aria-pressed`, never by colour alone (rule 05).
 * When the row is wider than its container it scrolls sideways.
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onValueChange,
  className = '',
  ...props
}: SegmentedControlProps<T>) {
  const groupRef = useRef<HTMLDivElement>(null)
  const {
    ref: thumbRef,
    style: thumbStyle,
    filter: thumbFilter,
  } = useLiquidGlass<HTMLSpanElement>(THUMB_LENS)

  // Options differ in width, so the thumb is sized and placed from the selected
  // button's box. Written straight to the DOM: no re-render, and it runs before
  // paint so the thumb never flashes in the wrong spot.
  useLayoutEffect(() => {
    const group = groupRef.current
    const thumb = thumbRef.current
    if (!group || !thumb) return

    const place = () => {
      const selected = group.querySelector<HTMLElement>('[aria-pressed="true"]')
      thumb.hidden = !selected
      if (!selected) return
      thumb.style.width = `${selected.offsetWidth}px`
      thumb.style.height = `${selected.offsetHeight}px`
      thumb.style.translate = `${selected.offsetLeft}px ${selected.offsetTop}px`
    }
    place()

    // Labels change width with the locale and the font loading
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(place)
    group.querySelectorAll('button').forEach((button) => observer.observe(button))
    return () => observer.disconnect()
  }, [value, options, thumbRef])

  return (
    <div
      ref={groupRef}
      role="group"
      // The padding (cancelled by the negative margin) leaves room for the thumb's
      // press stretch, which the sideways scroll would otherwise clip
      className={cn(
        'group/segmented relative isolate -m-1 flex [scrollbar-width:none] items-center gap-1 overflow-x-auto p-1',
        className,
      )}
      {...props}
    >
      <span
        ref={thumbRef}
        aria-hidden="true"
        className={cn(
          'top-0 left-0',
          thumbGlideClasses,
          blueGlassThumbClasses,
          thumbPressedClasses,
        )}
        style={thumbStyle}
      >
        {thumbFilter}
      </span>

      {options.map((option) => {
        const selected = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onValueChange(option.value)}
            className={cn(
              'relative flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-button whitespace-nowrap',
              'transition-[background-color,color] duration-300 ease-out',
              'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent',
              // Pressed: the thumb turns clear, so the selected label switches to ink
              selected
                ? [onThumbTextClasses, 'active:text-text-primary']
                : 'text-text-primary hover:bg-glass-control',
            )}
          >
            {option.label}
            {/* Keeps the accessible name "Peers 4", not "Peers4"; flex gap handles the visual space */}
            {option.count !== undefined && ' '}
            {option.count !== undefined && (
              <span
                className={cn(
                  'text-label transition-colors duration-300',
                  selected
                    ? 'text-text-on-accent/80 group-has-[[aria-pressed=true]:active]/segmented:text-text-secondary'
                    : 'text-text-muted',
                )}
              >
                {option.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

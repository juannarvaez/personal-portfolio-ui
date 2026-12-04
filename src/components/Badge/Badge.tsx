import { Fragment, type HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /**
   * Pieces of metadata shown in order, joined by a middle dot
   * (e.g. `['v6.0-beta', 'Strategy & Execution', 'in progress']`).
   */
  items: string[]
}

/**
 * Small liquid glass pill for short metadata: versions, status, categories.
 * Mono label type in accent blue (accent marks versions: color rule 01 in src/index.css)
 * on a glass plate (66% white, the most opaque glass level) with the shared
 * gradient rim (`glass-rim`).
 *
 * The separators are decorative and hidden from screen readers, so the badge
 * is read as a plain list of words.
 */
const badgeClasses = [
  'relative isolate inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 rounded-full px-3.5 py-1.5',
  'text-label text-accent',
  'bg-glass-plate backdrop-blur-md supports-[not(backdrop-filter:blur(0))]:bg-surface-white',
  'shadow-[inset_0_1px_1px_rgb(255_255_255/0.5),0_4px_12px_-6px_rgb(0_0_0/0.2)]',
  'glass-rim',
].join(' ')

export function Badge({ items, className = '', ...props }: BadgeProps) {
  return (
    <span className={cn(badgeClasses, className)} {...props}>
      {items.map((item, i) => (
        <Fragment key={`${i}-${item}`}>
          {i > 0 && <span aria-hidden="true">·</span>}
          <span>{item}</span>
        </Fragment>
      ))}
    </span>
  )
}

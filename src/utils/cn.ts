import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/**
 * The type scale from `src/index.css` (`@utility text-h1` … `text-control`).
 * They are font sizes, so tailwind-merge must not mistake `text-label` for a
 * text color and drop it next to `text-text-primary`.
 */
const TEXT_STYLES = [
  'h1',
  'h2',
  'h3',
  'h4',
  'quote',
  'brand',
  'lead',
  'body',
  'body-strong',
  'small',
  'button',
  'label',
  'control',
]

const twMerge = extendTailwindMerge<'glass-rim'>({
  extend: {
    theme: { text: TEXT_STYLES },
    // Other custom utilities from src/index.css, each in its own group
    classGroups: { 'glass-rim': ['glass-rim'] },
  },
})

/**
 * Joins class names and resolves Tailwind conflicts: falsy values are dropped,
 * and a later class replaces an earlier one that sets the same thing
 * (`cn('px-8', 'px-4')` → `'px-4'`). Pass the `className` prop last so the
 * caller wins.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

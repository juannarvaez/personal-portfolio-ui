import type { ButtonHTMLAttributes } from 'react'
import { controlGlassClasses, controlInteractionClasses, useLiquidGlass } from '@/components/glass'
import { cn } from '@/utils/cn'

export interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-label'
> {
  /** Accessible name. Required because the button only shows an icon. */
  label: string
  /** How far (px) the backdrop bends at the edges. 0 disables it. Chromium only. */
  refraction?: number
  /** Backdrop blur in px. */
  blur?: number
}

/**
 * Round 44px liquid glass button for a single icon (carousel arrows, close).
 * Uses the light control glass, so the icon is navy ink.
 */
export function IconButton({
  label,
  refraction = 20,
  blur = 8,
  className = '',
  type = 'button',
  style,
  children,
  ...props
}: IconButtonProps) {
  const { ref, style: glassStyle, filter } = useLiquidGlass<HTMLButtonElement>({ refraction, blur })

  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        controlGlassClasses,
        controlInteractionClasses,
        'inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-xl',
        className,
      )}
      style={{ ...glassStyle, ...style }}
      {...props}
    >
      {filter}
      {children}
    </button>
  )
}

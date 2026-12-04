import { useState, type HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

type Size = 'md' | 'lg'

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Person's full name; its first two words give the initials. */
  name: string
  /** Photo URL. Without one, or if it fails to load, the initials are shown. */
  src?: string | null
  size?: Size
}

const sizeClasses: Record<Size, string> = {
  md: 'size-16 text-h4',
  lg: 'size-32 text-h2',
}

/** "Juan David Fernandez" → "JD". */
function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('')
}

/**
 * Round profile picture with a white glass ring and floating shadow. Falls back
 * to serif initials on an accent disc when there is no photo or it fails to
 * load (e.g. an expired LinkedIn URL).
 *
 * Decorative: it is hidden from screen readers, so always show the person's
 * name next to it.
 */
export function Avatar({ name, src, size = 'md', className = '', ...props }: AvatarProps) {
  // Remember which URL failed, so a new `src` gets a fresh attempt
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const photo = src && src !== failedSrc ? src : null

  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full select-none',
        'bg-accent font-display text-text-on-accent',
        'shadow-[0_8px_24px_-8px_rgb(0_0_0/0.35)]',
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {photo ? (
        <img
          src={photo}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailedSrc(photo)}
          className="size-full object-cover"
        />
      ) : (
        initials(name)
      )}
    </span>
  )
}

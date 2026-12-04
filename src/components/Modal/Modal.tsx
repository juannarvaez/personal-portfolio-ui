import {
  useEffect,
  useId,
  useRef,
  type MouseEvent,
  type ReactNode,
  type SyntheticEvent,
} from 'react'
import { useLiquidGlass } from '@/components/glass'
import { IconButton } from '@/components/IconButton'
import { CloseIcon } from '@/components/icons'
import { cn } from '@/utils/cn'

export interface ModalProps {
  /** Whether the modal is shown. The parent owns this state. */
  open: boolean
  /** Called when the user asks to close: close button, Esc or a click on the backdrop. */
  onClose: () => void
  /** Heading of the panel; also the dialog's accessible name. */
  title: ReactNode
  /** Small mono tag above the title (e.g. a section number). */
  eyebrow?: ReactNode
  /** Supporting line under the title; also the dialog's accessible description. */
  description?: ReactNode
  /** Accessible name of the close button. */
  closeLabel?: string
  /**
   * How far (px) the backdrop bends at the panel's edges. 0 disables it. Chromium only.
   * The panel is large and the page behind it is already blurred, so it needs a
   * stronger lens than a card to read as glass.
   */
  refraction?: number
  /**
   * Backdrop blur in px, applied after the refraction: keep it low or it smooths
   * the bent edges away.
   */
  blur?: number
  /** Extra classes for the panel, e.g. to change its width. */
  className?: string
  children?: ReactNode
}

/**
 * Liquid glass modal panel (glass/panel, 40% white) over a receding page.
 *
 * Built on the native `<dialog>` opened with `showModal()`, so the browser
 * provides the top layer, focus trapping, inert page content, Esc to close
 * and focus restoration. `::backdrop` is only a light mist scrim.
 *
 * Opening it, the page behind recedes (blurs, shrinks slightly and fades;
 * see `[data-modal-scene]` in index.css) while the panel pops in with a small
 * overshoot. Mark the page's root with `data-modal-scene` and render the modal
 * outside it. Closing, the panel disappears at once and the page eases back.
 *
 * The panel's own blur sits on a separate layer behind the content: an element
 * with a backdrop-filter becomes the backdrop root of its descendants, which
 * would stop the glass close button from seeing the page (see Switch).
 *
 * Long content scrolls inside the panel while the header's close button stays put.
 * To scroll only part of the content (e.g. below a row of tabs), give that part
 * `min-h-0 overflow-y-auto`: the body is a flex column, so it shrinks to fit and
 * the rest stays fixed.
 */
export function Modal({
  open,
  onClose,
  title,
  eyebrow,
  description,
  closeLabel = 'Close',
  refraction = 120,
  blur = 4,
  className = '',
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()
  const {
    ref: glassRef,
    style: glassStyle,
    filter: glassFilter,
  } = useLiquidGlass<HTMLSpanElement>({ refraction, blur })

  // Keep the native dialog in sync with the `open` prop
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  // Esc fires `cancel`: let the parent decide, so `open` stays the single source of truth
  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault()
    onClose()
  }

  // The dialog has no padding, so a click whose target is the dialog itself landed on ::backdrop
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onCancel={handleCancel}
      onClick={handleClick}
      className={[
        'm-auto max-h-none max-w-none overflow-visible bg-transparent p-0 text-text-primary',
        // Light mist over the receding page; the blur comes from the page itself
        // 'backdrop:bg-surface-mist/25',
        // Pops in from slightly below and smaller; replays on every open (display: none → block)
        'animate-modal-pop motion-reduce:animate-none',
      ].join(' ')}
    >
      <div
        className={cn(
          'glass-rim relative isolate flex max-h-[calc(100dvh-2rem)] w-[min(56rem,calc(100vw-2rem))] flex-col rounded-4xl',
          'shadow-[inset_0_0_40px_rgb(255_255_255/0.2),inset_0_1px_1px_rgb(255_255_255/0.5),0_32px_64px_-24px_rgb(0_0_0/0.35)]',
          className,
        )}
      >
        <span
          ref={glassRef}
          aria-hidden="true"
          style={glassStyle}
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-glass-panel supports-[not(backdrop-filter:blur(0))]:bg-surface-mist"
        >
          {glassFilter}
        </span>

        <IconButton
          label={closeLabel}
          onClick={onClose}
          className="absolute top-6 right-6 z-10 md:top-8 md:right-8"
        >
          <CloseIcon />
        </IconButton>

        {/* Column, so a child with `min-h-0 overflow-y-auto` can take over the scroll
          and keep the header (and anything above it) in place */}
        <div
          data-modal-body
          className="flex min-h-0 flex-col overflow-y-auto overscroll-contain p-6 md:p-10"
        >
          <header className="mb-6 shrink-0 pr-14 md:mb-8">
            {eyebrow && <p className="mb-1 text-label text-accent">{eyebrow}</p>}
            <h2 id={titleId} className="text-h3 text-text-primary md:text-h2">
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className="mt-1 text-body text-text-secondary">
                {description}
              </p>
            )}
          </header>
          {children}
        </div>
      </div>
    </dialog>
  )
}

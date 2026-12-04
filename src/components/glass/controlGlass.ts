/**
 * Light liquid glass recipe for small controls (glass/control, 22% white) with
 * navy ink content: gradient rim (`glass-rim`, defined in index.css), inner
 * glow and a soft floating shadow, matching the Switch track.
 *
 * Pair it with `useLiquidGlass` for the blur and refraction. It sets
 * `relative isolate`, so the rim and any `-z-10` layer stay inside.
 */
export const controlGlassClasses = [
  'relative isolate overflow-hidden glass-rim',
  'bg-glass-control text-text-primary supports-[not(backdrop-filter:blur(0))]:bg-surface-mist',
  'shadow-[inset_0_0_16px_rgb(255_255_255/0.14),inset_0_1px_1px_rgb(255_255_255/0.3),0_8px_24px_-10px_rgb(0_0_0/0.35)]',
].join(' ')

/** Shared hover, press and focus feedback for glass controls. */
export const controlInteractionClasses = [
  'transition-[translate,scale,background-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
  'hover:bg-glass-panel active:scale-[0.96]',
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent',
  'disabled:pointer-events-none disabled:opacity-40',
  'motion-reduce:transition-none motion-reduce:active:scale-100',
].join(' ')

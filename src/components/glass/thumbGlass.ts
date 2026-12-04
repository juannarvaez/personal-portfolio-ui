import type { LiquidGlassOptions } from './useLiquidGlass'

/**
 * Selection thumb shared by Switch and SegmentedControl: an absolutely
 * positioned pill that glides under the selected option with a springy
 * overshoot. Each component adds its own "pressed" classes (stretch + clear
 * glass), because what counts as pressed depends on its markup.
 */
export const thumbGlideClasses = [
  'pointer-events-none absolute rounded-full',
  'transition-[translate,width,scale,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
  'motion-reduce:transition-none',
].join(' ')

/**
 * Blue liquid glass thumb, built with the Card recipe: real backdrop blur +
 * refraction (useLiquidGlass with `THUMB_LENS`), a translucent accent tint
 * instead of Card's smoked black, inner glow, gradient rim, floating shadow and
 * the soft specular bloom in the top-left corner.
 */
export const blueGlassThumbClasses = [
  'isolate overflow-hidden glass-rim',
  'bg-accent/50 supports-[not(backdrop-filter:blur(0))]:bg-accent',
  'shadow-[inset_0_0_14px_rgb(255_255_255/0.1),inset_0_1px_1px_rgb(255_255_255/0.3),0_8px_16px_-6px_rgb(0_0_0/0.4)]',
  'before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit]',
  'before:bg-[radial-gradient(90%_70%_at_10%_0%,rgb(255_255_255/0.16),transparent_60%)]',
].join(' ')

/** Same lens as the home Cards (strong refraction, light blur), scaled to a small thumb. */
export const THUMB_LENS: LiquidGlassOptions = { refraction: 30, blur: 4 }

/** Cream label lifted off the translucent blue thumb (same lift as Card text). */
export const onThumbTextClasses = 'text-text-on-accent [text-shadow:0_1px_2px_rgb(0_0_0/0.2)]'

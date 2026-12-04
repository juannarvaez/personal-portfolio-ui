import officeWorkspaceBg from '@/assets/images/office-workspace-bg.jpg'

/** Tiny specks scattered over the haze, in the SVG's 780×486 viewBox. */
const SPECKS = [
  [94, 76],
  [258, 56],
  [484, 42],
  [62, 222],
  [702, 212],
  [272, 145],
  [515, 339],
  [320, 418],
  [476, 437],
  [726, 428],
]

/**
 * Full-screen page backdrop shared by every page: the blurred office photo
 * with a soft blue haze (blurred orbs + specks) at 30% opacity on top.
 *
 * Both layers are `fixed` at `-z-10` and purely decorative, so render this
 * inside an `isolate` container to keep them above the page background.
 */
export function PageBackground() {
  return (
    <>
      {/* Scaled up so the blur doesn't fade the edges */}
      <img
        src={officeWorkspaceBg}
        alt=""
        aria-hidden="true"
        decoding="async"
        className="pointer-events-none fixed inset-0 -z-10 h-full w-full scale-110 object-cover blur-xs"
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 780 486"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-30"
      >
        <defs>
          <radialGradient id="page-haze-base" cx="50%" cy="50%" r="75%">
            <stop offset="0%" stopColor="#d9dde5" />
            <stop offset="100%" stopColor="#c6d2e2" />
          </radialGradient>
          <radialGradient id="page-haze-orb-soft">
            <stop offset="0%" stopColor="#b4c8e6" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#b9cbe6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#c6d2e2" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="page-haze-orb-deep">
            <stop offset="0%" stopColor="#8fa8d6" stopOpacity="1" />
            <stop offset="55%" stopColor="#9ab0db" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#c6d2e2" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="page-haze-glow">
            <stop offset="0%" stopColor="#dde0e6" stopOpacity="1" />
            <stop offset="65%" stopColor="#dadee6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#d4dae3" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="780" height="486" fill="url(#page-haze-base)" />
        {/* Large pale orb, top-left */}
        <circle cx="120" cy="110" r="170" fill="url(#page-haze-orb-soft)" />
        {/* Central light glow */}
        <circle cx="420" cy="300" r="175" fill="url(#page-haze-glow)" />
        {/* Deeper blue orbs, top-right and bottom-right */}
        <circle cx="620" cy="65" r="115" fill="url(#page-haze-orb-deep)" />
        <circle cx="680" cy="390" r="110" fill="url(#page-haze-orb-deep)" />

        <g fill="#7f93bd">
          {SPECKS.map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={1.2} />
          ))}
        </g>
      </svg>
    </>
  )
}

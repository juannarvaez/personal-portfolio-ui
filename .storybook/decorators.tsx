import type { Decorator } from '@storybook/react-vite'
import officeWorkspaceBg from '@/assets/images/office-workspace-bg.jpg'
import { LOCALES, LocaleProvider, type Locale } from '@/i18n'
import { cn } from '@/utils/cn'

/**
 * Scenes behind glass components, so they have something to refract. A story
 * file picks one with `parameters: { backdrop: 'mist' }`; without it, the story
 * renders on the plain canvas. Raw colors are allowed here (standards, section 5):
 * they fake a page, they are not UI.
 */
const BACKDROPS = ['mist', 'dark', 'photo'] as const
export type Backdrop = (typeof BACKDROPS)[number]

const backdropClasses: Record<Backdrop, string> = {
  // The site's own page: pale mist with soft blue and paper blobs
  mist: 'bg-surface-mist bg-[radial-gradient(35%_55%_at_30%_30%,#9fb8f0,transparent_70%),radial-gradient(30%_50%_at_75%_70%,#c7d5f3,transparent_70%),radial-gradient(25%_40%_at_60%_20%,#f5f0e6,transparent_70%)]',
  // A high-contrast scene that shows how clear and smoked glass bend the light
  dark: 'bg-[radial-gradient(40%_60%_at_55%_15%,#f5b955,transparent_70%),linear-gradient(115deg,#0f3b47_0%,#4f6a5e_45%,#0b1d26_46%,#071118_100%)]',
  // The photo behind the real pages
  photo: 'bg-cover bg-center',
}

function isBackdrop(value: unknown): value is Backdrop {
  return typeof value === 'string' && (BACKDROPS as readonly string[]).includes(value)
}

function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

/** Puts the story on the scene named by `parameters.backdrop`. */
export const withBackdrop: Decorator = (Story, { parameters }) => {
  const backdrop: unknown = parameters.backdrop
  if (!isBackdrop(backdrop)) return <Story />
  return (
    <div
      // Lets the Modal stories show the page receding behind the dialog
      data-modal-scene
      className={cn(
        'flex min-h-48 items-center justify-center overflow-hidden rounded-2xl p-12',
        backdropClasses[backdrop],
      )}
      style={backdrop === 'photo' ? { backgroundImage: `url(${officeWorkspaceBg})` } : undefined}
    >
      <Story />
    </div>
  )
}

/** Wraps every story in `LocaleProvider`, in the language picked in the toolbar. */
export const withLocale: Decorator = (Story, { globals }) => {
  const picked: unknown = globals.locale
  const locale = isLocale(picked) ? picked : 'en'
  return (
    // The provider reads its locale only on mount, so a new key remounts it on change
    <LocaleProvider key={locale} initialLocale={locale}>
      <Story />
    </LocaleProvider>
  )
}

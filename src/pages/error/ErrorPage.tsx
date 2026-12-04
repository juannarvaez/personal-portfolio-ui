import { useEffect } from 'react'
import { useRouteError } from 'react-router'
import { PageBackground } from '@/components/PageBackground'
import { LocaleProvider, useTexts } from '@/i18n'
import { cn } from '@/utils/cn'
import { errorTexts } from './error.i18n'

const actionClasses =
  'inline-flex items-center justify-center rounded-full px-6 py-3 text-button transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none'

/**
 * Friendly page for the root route's `errorElement`: shown when a page throws
 * while rendering or fails to load (for example, a lazy page file that no
 * longer exists after a deploy).
 *
 * It replaces the whole app shell, including the `LocaleProvider` in `App`,
 * so it brings its own.
 */
export function ErrorPage() {
  return (
    <LocaleProvider>
      <ErrorContent />
    </LocaleProvider>
  )
}

function ErrorContent() {
  const t = useTexts(errorTexts)
  const error = useRouteError()

  // The visitor sees a friendly message; the cause still reaches the console
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="relative isolate grid min-h-screen place-items-center px-4">
      <PageBackground />
      <div className="flex max-w-md flex-col items-center gap-4 text-center">
        <h1 className="text-h2 text-text-primary">{t.title}</h1>
        <p className="text-text-secondary">{t.body}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className={cn(
              actionClasses,
              'cursor-pointer bg-accent text-text-on-accent hover:bg-accent-bright',
            )}
          >
            {t.reload}
          </button>
          {/* A full page load, not a client-side navigation: it also clears a broken app state */}
          <a
            href="/"
            className={cn(
              actionClasses,
              'border border-border-control text-text-primary hover:bg-white/50',
            )}
          >
            {t.home}
          </a>
        </div>
      </div>
    </main>
  )
}

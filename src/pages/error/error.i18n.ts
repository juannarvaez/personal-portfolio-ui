import type { Localized } from '@/i18n'

/** English: the source of truth for the shape of `errorTexts`. */
const en = {
  title: 'Something went wrong',
  body: 'This page could not load. Reloading usually fixes it.',
  reload: 'Reload the page',
  home: 'Go to the home page',
}

export type ErrorTexts = typeof en

/** Copy for the error page. Spanish is typed against English, so a missing or extra key fails to compile. */
export const errorTexts: Localized<ErrorTexts> = {
  en,
  es: {
    title: 'Algo salió mal',
    body: 'Esta página no pudo cargar. Recargarla suele resolverlo.',
    reload: 'Recargar la página',
    home: 'Ir a la página de inicio',
  },
}

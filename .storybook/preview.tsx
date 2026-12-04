import type { Preview } from '@storybook/react-vite'
import { withBackdrop, withLocale } from './decorators'
import '../src/index.css'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // Every story is an accessibility test: an axe violation fails `npm run test:storybook`
    // (standards, section 7)
    a11y: { test: 'error' },
  },
  globalTypes: {
    locale: {
      description: 'Language of the components',
      toolbar: {
        title: 'Language',
        icon: 'globe',
        items: [
          { value: 'en', title: 'English' },
          { value: 'es', title: 'Español' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { locale: 'en' },
  // The first decorator wraps the story directly, so the locale wraps everything
  decorators: [withBackdrop, withLocale],
}

export default preview

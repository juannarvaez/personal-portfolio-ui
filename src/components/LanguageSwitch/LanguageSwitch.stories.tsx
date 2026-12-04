import type { Meta, StoryObj } from '@storybook/react-vite'
import { LanguageSwitch } from './LanguageSwitch'

/**
 * Wired to the app locale: it shows the toolbar's language, and flipping it
 * changes the language of the whole story.
 */
const meta = {
  title: 'Components/LanguageSwitch',
  component: LanguageSwitch,
  tags: ['autodocs'],
  parameters: { backdrop: 'mist' },
} satisfies Meta<typeof LanguageSwitch>

export default meta
type Story = StoryObj<typeof meta>

export const English: Story = {}

export const Spanish: Story = {
  globals: { locale: 'es' },
}

export const Disabled: Story = {
  args: { disabled: true },
}

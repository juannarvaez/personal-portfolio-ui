import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Switch } from './Switch'

const meta = {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: { onCheckedChange: fn(), 'aria-label': 'Toggle' },
  parameters: { backdrop: 'mist' },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Off: Story = {}

export const On: Story = {
  args: { defaultChecked: true },
}

export const WithLabels: Story = {
  args: {
    labels: { off: 'EN', on: 'ES' },
    'aria-label': 'Spanish',
  },
}

export const Disabled: Story = {
  args: { disabled: true, defaultChecked: true },
}

/** Controlled usage: language picker driven by app state. */
export const Controlled: Story = {
  render: (args) => {
    const [lang, setLang] = useState<'en' | 'es'>('en')
    return (
      <div className="flex flex-col items-center gap-4">
        <Switch
          {...args}
          labels={{ off: 'EN', on: 'ES' }}
          aria-label="Spanish"
          checked={lang === 'es'}
          onCheckedChange={(on) => {
            setLang(on ? 'es' : 'en')
            args.onCheckedChange?.(on)
          }}
        />
        <p className="text-label text-text-muted">lang: {lang}</p>
      </div>
    )
  },
}

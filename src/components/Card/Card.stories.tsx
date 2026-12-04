import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from './Card'

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    className: 'w-80',
    children: (
      <>
        <h3 className="text-h4">Liquid Glass</h3>
        <p className="mt-2 text-small text-text-secondary">
          A translucent surface that refracts and brightens whatever sits behind it.
        </p>
      </>
    ),
  },
  parameters: { backdrop: 'dark' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['clear', 'smoked', 'frosted'] },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Clear: Story = {
  args: { variant: 'clear' },
}

export const Smoked: Story = {
  args: { variant: 'smoked' },
}

/** Refraction shows best over a detailed backdrop (Chromium only). */
export const Refraction: Story = {
  args: { refraction: 100, blur: 2, className: 'h-56 w-96' },
  argTypes: {
    refraction: { control: { type: 'range', min: 0, max: 150 } },
    blur: { control: { type: 'range', min: 0, max: 30 } },
  },
  parameters: { backdrop: 'photo' },
}

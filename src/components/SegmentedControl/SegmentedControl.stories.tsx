import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { SegmentedControl } from './SegmentedControl'

const options = [
  { value: 'all', label: 'All', count: 13 },
  { value: 'leaders', label: 'Leaders', count: 4 },
  { value: 'ledByMe', label: 'People I led', count: 3 },
  { value: 'peers', label: 'Peers', count: 4 },
  { value: 'clients', label: 'Clients', count: 2 },
]

const meta = {
  title: 'Components/SegmentedControl',
  component: SegmentedControl,
  tags: ['autodocs'],
  args: {
    options,
    value: 'all',
    onValueChange: fn(),
    'aria-label': 'Filter by relationship',
  },
  parameters: { backdrop: 'mist' },
} satisfies Meta<typeof SegmentedControl<string>>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithoutCounts: Story = {
  args: { options: options.map(({ value, label }) => ({ value, label })) },
}

/** Narrow container: the row scrolls sideways. */
export const Overflowing: Story = {
  args: { className: 'max-w-64' },
}

export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState('all')
    return (
      <SegmentedControl
        {...args}
        value={value}
        onValueChange={(next) => {
          setValue(next)
          args.onValueChange(next)
        }}
      />
    )
  },
}

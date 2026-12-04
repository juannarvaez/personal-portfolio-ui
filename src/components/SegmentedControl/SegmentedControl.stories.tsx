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
  decorators: [
    (Story) => (
      <div className="flex min-h-32 items-center justify-center rounded-2xl bg-surface-mist bg-[radial-gradient(35%_55%_at_30%_30%,#9fb8f0,transparent_70%),radial-gradient(30%_50%_at_75%_70%,#c7d5f3,transparent_70%),radial-gradient(25%_40%_at_60%_20%,#f5f0e6,transparent_70%)] p-12">
        <Story />
      </div>
    ),
  ],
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

import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons'
import { IconButton } from './IconButton'

const meta = {
  title: 'Components/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  args: { label: 'Next', onClick: fn(), children: <ChevronRightIcon /> },
  decorators: [
    (Story) => (
      <div className="flex min-h-32 items-center justify-center rounded-2xl bg-surface-mist bg-[radial-gradient(35%_55%_at_30%_30%,#9fb8f0,transparent_70%),radial-gradient(30%_50%_at_75%_70%,#c7d5f3,transparent_70%),radial-gradient(25%_40%_at_60%_20%,#f5f0e6,transparent_70%)] p-12">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof IconButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Previous: Story = {
  args: { label: 'Previous', children: <ChevronLeftIcon /> },
}

export const Disabled: Story = {
  args: { disabled: true },
}

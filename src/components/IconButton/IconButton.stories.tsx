import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons'
import { IconButton } from './IconButton'

const meta = {
  title: 'Components/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  args: { label: 'Next', onClick: fn(), children: <ChevronRightIcon /> },
  parameters: { backdrop: 'mist' },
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

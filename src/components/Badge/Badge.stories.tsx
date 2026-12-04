import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './Badge'

const meta = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { items: ['v6.0-beta', 'Strategy & Execution', 'in progress'] },
  parameters: { backdrop: 'mist' },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Single: Story = {
  args: { items: ['v6.0-beta'] },
}

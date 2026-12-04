import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './Badge'

const meta = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { items: ['v6.0-beta', 'Strategy & Execution', 'in progress'] },
  decorators: [
    // Glass needs something behind it to refract
    (Story) => (
      <div className="flex min-h-32 items-center justify-center rounded-2xl bg-surface-mist bg-[radial-gradient(35%_55%_at_30%_30%,#9fb8f0,transparent_70%),radial-gradient(30%_50%_at_75%_70%,#c7d5f3,transparent_70%),radial-gradient(25%_40%_at_60%_20%,#f5f0e6,transparent_70%)] p-12">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Single: Story = {
  args: { items: ['v6.0-beta'] },
}

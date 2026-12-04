import type { Meta, StoryObj } from '@storybook/react-vite'
import profilePortrait from '@/assets/images/profile-portrait.png'
import { Avatar } from './Avatar'

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  args: { name: 'Manuel Perche' },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'lg'] },
  },
  decorators: [
    (Story) => (
      <div className="flex min-h-40 items-center justify-center rounded-2xl bg-surface-mist bg-[radial-gradient(35%_55%_at_30%_30%,#9fb8f0,transparent_70%),radial-gradient(30%_50%_at_75%_70%,#c7d5f3,transparent_70%)] p-12">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const Initials: Story = {}

export const Large: Story = {
  args: { size: 'lg' },
}

export const WithPhoto: Story = {
  args: { size: 'lg', src: profilePortrait, name: 'Juan C. Narváez' },
}

/** A broken URL falls back to the initials. */
export const BrokenPhoto: Story = {
  args: { size: 'lg', src: 'https://invalid.example/photo.jpg' },
}

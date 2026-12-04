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
  parameters: { backdrop: 'mist' },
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

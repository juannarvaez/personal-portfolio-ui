import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { Button } from '@/components/Button'
import { Modal } from './Modal'

const meta = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    open: true,
    onClose: fn(),
    eyebrow: '01',
    title: 'Decision log',
    description: 'Four calls, the options I weighed, and what happened next.',
    closeLabel: 'Close',
    children: (
      <p className="rounded-3xl bg-glass-plate p-6 text-body text-text-primary">
        Any content goes here.
      </p>
    ),
  },
  decorators: [
    (Story) => (
      <div
        data-modal-scene
        className="flex min-h-[32rem] items-center justify-center bg-surface-mist bg-[radial-gradient(35%_55%_at_30%_30%,#9fb8f0,transparent_70%),radial-gradient(30%_50%_at_75%_70%,#c7d5f3,transparent_70%),radial-gradient(25%_40%_at_60%_20%,#f5f0e6,transparent_70%)] p-12"
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Modal>

export default meta
type Story = StoryObj<typeof meta>

/** The parent owns `open`; the modal only asks to close. */
export const Interactive: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open modal</Button>
        <Modal {...args} open={open} onClose={() => setOpen(false)} />
      </>
    )
  },
}

export const WithoutDescription: Story = {
  args: { description: undefined, eyebrow: undefined },
}

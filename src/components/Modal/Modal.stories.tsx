import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { Button } from '@/components/Button'
import { Modal } from './Modal'

const meta = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', backdrop: 'mist' },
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

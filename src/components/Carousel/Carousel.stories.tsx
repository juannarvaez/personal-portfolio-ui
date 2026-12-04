import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import officeWorkspaceBg from '@/assets/images/office-workspace-bg.jpg'
import { Card } from '@/components/Card'
import { IconButton } from '@/components/IconButton'
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons'
import { Carousel } from './Carousel'

const meta = {
  title: 'Components/Carousel',
  component: Carousel,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: { index: 0, onIndexChange: () => {}, 'aria-label': 'Example slides', children: null },
  decorators: [
    (Story) => (
      <div
        className="min-h-96 overflow-hidden bg-cover bg-center p-8"
        style={{ backgroundImage: `url(${officeWorkspaceBg})` }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Carousel>

export default meta
type Story = StoryObj<typeof meta>

const SLIDES = ['Decision log', 'Changelog', 'How I play support', 'Contact', 'Testimonials']

/** Controlled: the arrows live outside the carousel. Arrow keys work once focus is inside. */
export const Default: Story = {
  render: (args) => {
    const [index, setIndex] = useState(0)
    return (
      <div className="flex flex-col gap-6">
        <Carousel {...args} index={index} onIndexChange={setIndex}>
          {SLIDES.map((title) => (
            <Card key={title} variant="frosted" className="relative h-56">
              <h3>{title}</h3>
              <button type="button" className="mt-4 text-accent underline">
                Focusable content
              </button>
            </Card>
          ))}
        </Carousel>
        <div className="flex items-center justify-center gap-3">
          <IconButton label="Previous" disabled={index === 0} onClick={() => setIndex(index - 1)}>
            <ChevronLeftIcon />
          </IconButton>
          <span className="text-control">
            {index + 1} / {SLIDES.length}
          </span>
          <IconButton
            label="Next"
            disabled={index === SLIDES.length - 1}
            onClick={() => setIndex(index + 1)}
          >
            <ChevronRightIcon />
          </IconButton>
        </div>
      </div>
    )
  },
}

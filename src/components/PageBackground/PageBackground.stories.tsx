import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageBackground } from './PageBackground'

/**
 * The backdrop behind every page. Its layers are `fixed`; here `transform-gpu`
 * makes the frame their containing block, so they stay inside it instead of
 * covering the docs page.
 */
const meta = {
  title: 'Components/PageBackground',
  component: PageBackground,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div className="relative isolate h-96 transform-gpu overflow-hidden">
      <PageBackground />
    </div>
  ),
} satisfies Meta<typeof PageBackground>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

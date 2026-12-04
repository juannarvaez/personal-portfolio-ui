import { Modal } from '@/components/Modal'
import { useTexts } from '@/i18n'
import { homeTexts } from '../home.i18n'

export interface HowIPlaySupportModalProps {
  open: boolean
  onClose: () => void
}

/** Order of the principles in the grid; their copy lives in `home.howIPlaySupport.items`. */
const principleIds = ['communicate', 'prioritize', 'badNews', 'needFromYou'] as const

/**
 * The "How I play support" section: a one-line motto followed by four working
 * principles as glass plates in a two-column grid (one column on small screens),
 * each with a mono label and a short answer.
 */
export function HowIPlaySupportModal({ open, onClose }: HowIPlaySupportModalProps) {
  const texts = useTexts(homeTexts)
  const t = texts.howIPlaySupport

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow="03"
      title={texts.sections.howIPlaySupport.title}
      description={t.description}
      closeLabel={t.close}
    >
      <p className="mb-6 text-h4 text-text-primary md:text-h3">{t.motto}</p>

      <ul className="grid gap-4 md:grid-cols-2">
        {principleIds.map((id) => (
          <li
            key={id}
            className="glass-rim relative isolate flex flex-col gap-2 rounded-3xl bg-glass-plate p-6 shadow-[inset_0_1px_1px_rgb(255_255_255/0.6),0_12px_32px_-16px_rgb(0_0_0/0.25)]"
          >
            <h3 className="text-label text-accent">{t.items[id].label}</h3>
            <p className="text-body text-text-primary">{t.items[id].body}</p>
          </li>
        ))}
      </ul>
    </Modal>
  )
}

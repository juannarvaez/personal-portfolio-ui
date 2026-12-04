import { Modal } from '@/components/Modal'
import { useTexts } from '@/i18n'
import { decisions } from '../constants/decisionLog.constants'
import { homeTexts } from '../home.i18n'

export interface DecisionLogModalProps {
  open: boolean
  onClose: () => void
}

/**
 * The "Decision log" section: four decisions as glass plates in a two-column
 * grid (one column on small screens), each with its version, company and year.
 */
export function DecisionLogModal({ open, onClose }: DecisionLogModalProps) {
  const texts = useTexts(homeTexts)
  const t = texts.decisionLog

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow="01"
      title={texts.sections.decisionLog.title}
      description={t.description}
      closeLabel={t.close}
    >
      <ul className="grid gap-4 md:grid-cols-2">
        {decisions.map(({ id, version, company, year }) => (
          <li
            key={id}
            className="glass-rim relative isolate flex flex-col gap-2 rounded-3xl bg-glass-plate p-6 shadow-[inset_0_1px_1px_rgb(255_255_255/0.6),0_12px_32px_-16px_rgb(0_0_0/0.25)]"
          >
            <p className="text-label text-text-muted">
              {[version, company, year].filter(Boolean).join(' · ')}
            </p>
            <h3 className="text-h4 font-medium text-text-primary">{t.items[id].title}</h3>
            <p className="text-small text-text-secondary">{t.items[id].body}</p>
          </li>
        ))}
      </ul>
    </Modal>
  )
}

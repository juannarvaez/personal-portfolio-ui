import { Modal } from '@/components/Modal'
import { useTexts } from '@/i18n'
import { cn } from '@/utils/cn'
import { CONTACT_EMAIL, LINKEDIN_URL } from '../constants/contact.constants'
import { homeTexts } from '../home.i18n'

export interface ContactModalProps {
  open: boolean
  onClose: () => void
}

/** Pill link shared by both contact actions. */
const actionClasses =
  'inline-flex items-center justify-center rounded-full px-6 py-3 text-button transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none'

/**
 * The "Contact" section: one glass plate with a short pitch, a LinkedIn link
 * (the view's single primary action, in accent blue), the email as a secondary
 * outlined link, and location / time zone details.
 */
export function ContactModal({ open, onClose }: ContactModalProps) {
  const texts = useTexts(homeTexts)
  const t = texts.contact

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow="04"
      title={texts.sections.contact.title}
      description={t.description}
      closeLabel={t.close}
    >
      <div className="glass-rim relative isolate flex flex-col gap-6 rounded-3xl bg-glass-plate p-6 shadow-[inset_0_1px_1px_rgb(255_255_255/0.6),0_12px_32px_-16px_rgb(0_0_0/0.25)] md:p-8">
        <p className="max-w-xl text-lead text-text-primary">{t.pitch}</p>

        <div className="flex flex-wrap gap-3">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            className={cn(actionClasses, 'bg-accent text-text-on-accent hover:bg-accent-bright')}
          >
            LinkedIn
            <span className="sr-only">{t.opensInNewTab}</span>
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            aria-label={t.emailLabel(CONTACT_EMAIL)}
            className={cn(
              actionClasses,
              'border border-border-control text-text-primary hover:bg-white/50',
            )}
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <p className="text-label text-text-secondary">{texts.location}</p>
      </div>
    </Modal>
  )
}

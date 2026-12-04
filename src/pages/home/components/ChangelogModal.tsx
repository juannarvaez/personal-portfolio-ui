import { useState } from 'react'
import { Modal } from '@/components/Modal'
import { SegmentedControl } from '@/components/SegmentedControl'
import { useI18n, useTexts } from '@/i18n'
import { formatMonthYear } from '@/utils/formatDate'
import { cn } from '@/utils/cn'
import { releases } from '../constants/changelog.constants'
import { positions } from '../constants/experience.constants'
import { homeTexts } from '../home.i18n'

export interface ChangelogModalProps {
  open: boolean
  onClose: () => void
}

type ChangelogView = 'changelog' | 'experience'

const changelogViews: ChangelogView[] = ['changelog', 'experience']

/** Glass plate that holds the rows; long text always sits on glass-plate (color rule 03). */
const plateClasses =
  'glass-rim relative isolate rounded-3xl bg-glass-plate shadow-[inset_0_1px_1px_rgb(255_255_255/0.6),0_12px_32px_-16px_rgb(0_0_0/0.25)]'

/** Row divider: hairline between rows, none after the last one. */
const rowClasses = 'border-b border-border-hairline py-3 last:border-b-0'

/**
 * The "Changelog" section: the career as a list of versioned releases,
 * newest first. A segmented control switches between two views:
 *  - Changelog: one row per release (version · title · companies · year)
 *  - Work experience: one glass plate per LinkedIn position, with its
 *    company, dates, location and highlights
 */
export function ChangelogModal({ open, onClose }: ChangelogModalProps) {
  const { locale } = useI18n()
  const texts = useTexts(homeTexts)
  const t = texts.changelog
  const [view, setView] = useState<ChangelogView>('changelog')

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow="02"
      title={texts.sections.changelog.title}
      description={t.description}
      closeLabel={t.close}
    >
      {/* Header and tabs stay put; only the active view scrolls (see Modal's body) */}
      <div className="glass-rim relative isolate mb-6 inline-flex max-w-full shrink-0 self-start rounded-full bg-glass-control p-1.5 shadow-[inset_0_0_16px_rgb(255_255_255/0.14),inset_0_1px_1px_rgb(255_255_255/0.3)]">
        <SegmentedControl
          aria-label={t.viewsLabel}
          className="min-w-0"
          value={view}
          onValueChange={setView}
          options={changelogViews.map((value) => ({ value, label: t.views[value] }))}
        />
      </div>

      {/* The padding, cancelled by the negative margin, keeps the plates' rims and
        shadows from being clipped by the scroll area. It holds no links or buttons,
        so it takes focus itself: keyboard users scroll it with the arrow keys */}
      <div
        role="region"
        aria-label={t.views[view]}
        tabIndex={0}
        className="-mx-2 -mb-2 min-h-0 overflow-y-auto overscroll-contain rounded-3xl px-2 pb-2 focus-visible:outline-2 focus-visible:outline-accent"
      >
        {view === 'changelog' ? (
          <ol aria-label={t.views.changelog} className={cn(plateClasses, 'px-6 py-2')}>
            {releases.map(({ id, version, organizations, year }) => (
              <li
                key={id}
                className={cn(
                  rowClasses,
                  'grid grid-cols-[6rem_minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 md:grid-cols-[7rem_minmax(0,14rem)_minmax(0,1fr)_auto]',
                )}
              >
                <span className="text-label text-accent">{version}</span>
                <h3 className="text-h4 text-text-primary">{t.releases[id]}</h3>
                {/* On small screens the companies drop to their own line under the title */}
                <span className="col-start-2 row-start-2 text-small text-text-secondary md:col-start-3 md:row-start-1">
                  {organizations.length ? organizations.join(' · ') : '—'}
                </span>
                <span className="col-start-3 row-start-1 text-right text-label text-text-muted md:col-start-4">
                  {year ?? t.inProgress}
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <ol aria-label={t.views.experience} className="flex flex-col gap-4">
            {positions.map(({ id, company, client, start, end, location }) => (
              <li key={id} className={cn(plateClasses, 'flex gap-4 p-5 md:p-6')}>
                {/* Company mark: its initial on an accent tile. The name is right next to it */}
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent font-display text-h4 text-text-on-accent shadow-[0_8px_24px_-8px_rgb(0_0_0/0.35)]"
                >
                  {company[0]}
                </span>
                <div className="min-w-0">
                  <h3 className="text-body-strong text-text-primary">{t.positions[id].title}</h3>
                  <p className="text-body text-text-primary">
                    {company}
                    {client && (
                      <span className="text-text-secondary">
                        {' '}
                        · {t.client} {client}
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 text-label text-text-muted">
                    {formatMonthYear(start, locale)} –{' '}
                    {end ? formatMonthYear(end, locale) : t.present}
                    {location && ` · ${t.locations[location]}`}
                  </p>
                  <ul className="mt-4 flex flex-col gap-2">
                    {t.positions[id].highlights.map((highlight) => (
                      <li key={highlight} className="text-small text-text-secondary">
                        <span aria-hidden="true">· </span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </Modal>
  )
}

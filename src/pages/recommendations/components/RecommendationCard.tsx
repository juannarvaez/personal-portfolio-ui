import { useId, useState } from 'react'
import { Avatar } from '@/components/Avatar'
import { Card } from '@/components/Card'
import { ArrowUpRightIcon } from '@/components/icons'
import { useI18n, useTexts } from '@/i18n'
import { formatMonthYear } from '@/utils/formatDate'
import type { Recommendation } from '../constants/recommendations.constants'
import { recommendationsTexts } from '../recommendations.i18n'

export interface RecommendationCardProps {
  recommendation: Recommendation
}

/** LinkedIn headlines run long: keep the first two "|"-separated parts. */
function shortRole(role: string) {
  return role
    .split('|')
    .map((part) => part.trim())
    .filter(Boolean)
    .slice(0, 2)
    .join(' · ')
}

/**
 * One recommendation as a frosted liquid glass card: who wrote it on the left
 * (avatar, name, role, relationship, date, LinkedIn) and what they said on the
 * right, on a glass plate because it is long text (rule 03).
 *
 * The text starts collapsed to its first paragraph; "Read full recommendation"
 * expands it in place.
 */
export function RecommendationCard({ recommendation }: RecommendationCardProps) {
  const { locale } = useI18n()
  const t = useTexts(recommendationsTexts)
  const copy = t.items[recommendation.id]
  const [expanded, setExpanded] = useState(false)
  const bodyId = useId()

  const paragraphs = copy.body.split(/\n+/)
  const collapsible = paragraphs.length > 1
  const shown = collapsible && !expanded ? paragraphs.slice(0, 1) : paragraphs

  return (
    <Card
      variant="smoked"
      refraction={60}
      blur={12}
      className="relative grid gap-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8"
    >
      <div className="flex flex-col items-start gap-3">
        <Avatar name={recommendation.name} src={recommendation.photoUrl} size="lg" />
        <div>
          <h2 className="text-lead font-semibold text-text-primary">{recommendation.name}</h2>
          <p className="text-small text-text-primary">{shortRole(copy.role)}</p>
        </div>
        <p className="text-label text-text-secondary">
          {[t.relationships[recommendation.relationship]]}
        </p>
        {/* <Badge items={[t.relationships[recommendation.relationship]]} className="justify-start" /> */}

        <div className="flex flex-col gap-1 pt-2 md:mt-auto">
          <time dateTime={recommendation.date} className="text-label text-text-muted">
            {formatMonthYear(recommendation.date, locale)}
          </time>
          <a
            href={recommendation.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-sm text-small font-medium text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t.viewOnLinkedIn}
            <ArrowUpRightIcon />
            <span className="sr-only">{t.opensInNewTab}</span>
          </a>
        </div>
      </div>

      <figure className="glass-rim relative isolate flex flex-col gap-4 rounded-3xl bg-glass-plate p-6 shadow-[inset_0_1px_1px_rgb(255_255_255/0.6),0_12px_32px_-16px_rgb(0_0_0/0.3)] md:p-8">
        <blockquote className="flex flex-col gap-4">
          <p className="text-h4 text-text-primary md:text-h3">“{copy.quote}”</p>
          <div id={bodyId} className="flex flex-col gap-3 text-body text-text-secondary">
            {shown.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            {collapsible && !expanded && <p aria-hidden="true">…</p>}
          </div>
        </blockquote>
        {collapsible && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={bodyId}
            onClick={() => setExpanded((open) => !open)}
            className="cursor-pointer self-start rounded-sm text-small font-medium text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {expanded ? t.readLess : t.readMore}
          </button>
        )}
      </figure>
    </Card>
  )
}

import { useState } from 'react'
import { Link } from 'react-router'
import { Carousel } from '@/components/Carousel'
import { controlGlassClasses, controlInteractionClasses, useLiquidGlass } from '@/components/glass'
import { IconButton } from '@/components/IconButton'
import { ArrowLeftIcon, ChevronLeftIcon, ChevronRightIcon } from '@/components/icons'
import { LanguageSwitch } from '@/components/LanguageSwitch'
import { PageBackground } from '@/components/PageBackground'
import { SegmentedControl } from '@/components/SegmentedControl'
import { useTexts } from '@/i18n'
import { cn } from '@/utils/cn'
import { RecommendationCard } from './components/RecommendationCard'
import {
  filterRecommendations,
  recommendationFilters,
  recommendations,
  type RecommendationFilter,
} from './constants/recommendations.constants'
import { useFilterParam } from './hooks/useFilterParam'
import { recommendationsTexts } from './recommendations.i18n'

/** Static data, so the per-filter counts and the summary are computed once. */
const filterCounts = Object.fromEntries(
  recommendationFilters.map((filter) => [
    filter,
    filterRecommendations(recommendations, filter).length,
  ]),
) as Record<RecommendationFilter, number>

const stats = [
  { key: 'total', value: recommendations.length },
  { key: 'vpsOfEngineering', value: recommendations.filter((r) => r.vpOfEngineering).length },
  { key: 'ledByMe', value: filterCounts.ledByMe },
  { key: 'clients', value: filterCounts.clients },
] as const

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Recommendations page: LinkedIn recommendations in a peek carousel, with a
 * glass toolbar (arrows, position, relationship filters) and a summary row.
 */
export function Recommendations() {
  const t = useTexts(recommendationsTexts)
  // The filter lives in the URL (?filter=), so a reload or a shared link keeps it
  const [filter, setFilter] = useFilterParam()
  // The position belongs to one filter: when the filter changes (a chip, Back, a
  // link), the carousel starts over at the newest recommendation
  const [position, setPosition] = useState({ filter, index: 0 })
  const index = position.filter === filter ? position.index : 0
  const setIndex = (next: number) => setPosition({ filter, index: next })

  const visible = filterRecommendations(recommendations, filter)
  const current = visible[index]

  const {
    ref: backRef,
    style: backStyle,
    filter: backFilter,
  } = useLiquidGlass<HTMLAnchorElement>({ refraction: 20, blur: 8 })
  // The toolbar's glass lives on its own layer: an element with a backdrop-filter
  // would become the backdrop root of the glass buttons inside it (see Switch)
  const {
    ref: toolbarRef,
    style: toolbarStyle,
    filter: toolbarFilter,
  } = useLiquidGlass<HTMLSpanElement>({ refraction: 30, blur: 10 })

  const slideLabel = (i: number, total: number) => t.slidePosition(i + 1, total)

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden">
      <PageBackground />

      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 px-4 py-4 md:gap-8 md:px-8 md:py-6">
        <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <Link
            ref={backRef}
            to="/"
            style={backStyle}
            className={cn(
              controlGlassClasses,
              controlInteractionClasses,
              'inline-flex h-11 items-center gap-2 justify-self-start rounded-full px-3.5 text-button sm:px-4',
            )}
          >
            {backFilter}
            <ArrowLeftIcon className="text-lg" />
            <span className="max-sm:sr-only">{t.backLink}</span>
          </Link>
          <span className="text-brand whitespace-nowrap text-text-primary">Juan C. Narváez</span>
          <LanguageSwitch className="justify-self-end" />
        </header>

        <h1 className="text-h2 text-text-primary md:text-h1">{t.title}</h1>

        <Carousel
          index={index}
          onIndexChange={setIndex}
          aria-label={t.carouselLabel}
          slideLabel={slideLabel}
        >
          {visible.map((recommendation) => (
            <RecommendationCard key={recommendation.id} recommendation={recommendation} />
          ))}
        </Carousel>

        <div className="flex flex-col items-center gap-4 pb-6">
          <div className="glass-rim relative isolate flex max-w-full items-center gap-1.5 rounded-full p-1.5 shadow-[inset_0_0_16px_rgb(255_255_255/0.14),inset_0_1px_1px_rgb(255_255_255/0.3),0_12px_32px_-12px_rgb(0_0_0/0.35)]">
            <span
              ref={toolbarRef}
              aria-hidden="true"
              style={toolbarStyle}
              className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-glass-control supports-[not(backdrop-filter:blur(0))]:bg-surface-mist"
            >
              {toolbarFilter}
            </span>

            <IconButton
              label={t.previous}
              disabled={index === 0}
              onClick={() => setIndex(index - 1)}
            >
              <ChevronLeftIcon />
            </IconButton>

            <span
              aria-hidden="true"
              className="shrink-0 px-2 text-control whitespace-nowrap text-text-primary tabular-nums"
            >
              {pad(index + 1)} / {pad(visible.length)}
            </span>
            {/* Announces the slide change to screen readers */}
            <span className="sr-only" aria-live="polite">
              {current && `${slideLabel(index, visible.length)}: ${current.name}`}
            </span>

            <span aria-hidden="true" className="h-6 w-px shrink-0 bg-border-hairline" />
            <SegmentedControl
              aria-label={t.filtersLabel}
              className="min-w-0"
              value={filter}
              onValueChange={setFilter}
              options={recommendationFilters.map((value) => ({
                value,
                label: t.filters[value],
                count: filterCounts[value],
              }))}
            />
            <span aria-hidden="true" className="h-6 w-px shrink-0 bg-border-hairline" />

            <IconButton
              label={t.next}
              disabled={index >= visible.length - 1}
              onClick={() => setIndex(index + 1)}
            >
              <ChevronRightIcon />
            </IconButton>
          </div>

          <dl className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {stats.map(({ key, value }) => (
              <div key={key} className="flex items-baseline gap-2">
                <dt className="order-2 text-label text-text-secondary">{t.stats[key]}</dt>
                <dd className="order-1 font-display text-h4 text-text-primary">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}

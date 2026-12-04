import { useState } from 'react'
import { Link } from 'react-router'
import profilePortrait from '@/assets/images/profile-portrait.png'
import { Badge } from '@/components/Badge'
import { Card } from '@/components/Card'
import { LanguageSwitch } from '@/components/LanguageSwitch'
import { PageBackground } from '@/components/PageBackground'
import { useTexts } from '@/i18n'
import { cn } from '@/utils/cn'
import { floatSeed } from '@/utils/floatSeed'
import { ChangelogModal } from './components/ChangelogModal'
import { ContactModal } from './components/ContactModal'
import { HowIPlaySupportModal } from './components/HowIPlaySupportModal'
import { DecisionLogModal } from './components/DecisionLogModal'
import { decisions } from './constants/decisionLog.constants'
import { sectionPreviews } from './constants/home.constants'
import { useConstellationLines } from './hooks/useConstellationLines'
import { useModalParam } from './hooks/useModalParam'
import { homeTexts } from './home.i18n'

/** Focus ring shared by the interactive card wrappers (link or button). */
const cardTriggerClasses =
  'block w-full cursor-pointer rounded-4xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'

export function Home() {
  const t = useTexts(homeTexts)
  const { containerRef, cardRefs, segments, hub } = useConstellationLines(sectionPreviews.length)
  // One random float phase per card, fixed for the lifetime of the page
  const [floatSeeds] = useState(() => sectionPreviews.map(() => floatSeed()))
  // The open modal lives in the URL (?modal=), so a reload or a shared link keeps it
  const { modal: activeModal, openModal, closeModal } = useModalParam()

  return (
    <>
      {/* data-modal-scene: the whole page recedes while a modal is open (see Modal) */}
      <div
        data-modal-scene
        className="relative isolate flex min-h-screen w-full items-center justify-center overflow-hidden"
      >
        <span className="absolute top-4 left-4 text-brand">Ing. Juan C. Narváez</span>
        <span className="absolute bottom-4 left-4 text-label">{t.location}</span>
        {/* z-10: the constellation grid below is full width and would otherwise
          sit on top of the switch and take its clicks */}
        <LanguageSwitch className="absolute top-4 right-4 z-10" />
        <PageBackground />

        <div
          ref={containerRef}
          className="relative grid min-h-screen w-full max-w-7xl grid-cols-1 content-center gap-8 px-4 py-16 md:grid-cols-2 md:gap-x-12 md:px-8 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:grid-rows-[repeat(6,auto)] lg:gap-x-8 xl:gap-x-12"
        >
          {/* Constellation lines, drawn behind the cards */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            {segments.map((s, i) => (
              <line
                key={i}
                {...s}
                className="stroke-white/40"
                strokeWidth={1}
                strokeDasharray="2 6"
                strokeLinecap="round"
              />
            ))}
            {/* The point every line converges on */}
            {hub && <circle cx={hub.x} cy={hub.y} r={3} className="fill-white/70" />}
          </svg>

          {/* Hero: on lg+ it owns the middle column across all six rows, so the cards can only
            sit to its left and right. The grid is centered, so the hero stays at the
            container's center (the viewport center, same point as the constellation hub) */}
          {/* --portrait-h: the portrait's height scales with the viewport (55% of its height),
            floored at 18rem so it stays readable on short screens and capped at the source's
            native 760px to avoid upscaling */}
          <section className="relative flex flex-col items-center self-center text-center [--portrait-h:clamp(18rem,55dvh,760px)] md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-6 lg:row-start-1 lg:max-w-sm xl:max-w-none">
            <img
              src={profilePortrait}
              alt={t.portraitAlt}
              width={431}
              height={760}
              decoding="async"
              className="pointer-events-none h-(--portrait-h) w-auto drop-shadow-xl select-none"
            />
            {/* Pulled up over the portrait's faded bottom, proportional to its height */}
            <div className="relative z-10 mt-[calc(-0.10*var(--portrait-h))] flex flex-col items-center">
              <Badge items={t.status} />
              <h1 className="xl:whitespace-nowrap">
                {t.headline.first}
                <br /> {t.headline.second}
              </h1>
              <p>{t.tagline}</p>
              <p>{t.cta}</p>
            </div>
          </section>

          {sectionPreviews.map((preview, i) => {
            // A local const keeps its narrowing inside the onClick closure
            const { modal } = preview
            const card = (
              <Card
                className="relative flex h-40 w-full max-w-64 animate-float items-end transition-[scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-10 hover:scale-105 motion-reduce:animate-none motion-reduce:transition-none"
                style={floatSeeds[i]}
                variant="smoked"
                refraction={100}
                blur={4}
              >
                <div>
                  <h3 className="text-text-primary">{t.sections[preview.id].title}</h3>
                  <p className="text-label text-text-secondary">
                    {/* The decision log card shows a live count, so its copy is a function */}
                    {preview.id === 'decisionLog'
                      ? t.sections.decisionLog.body(decisions.length)
                      : t.sections[preview.id].body}
                  </p>
                </div>
              </Card>
            )

            return (
              <div
                key={preview.id}
                ref={(el) => {
                  cardRefs.current[i] = el
                }}
                className={cn('relative w-full max-w-64', preview.placement)}
              >
                {preview.to ? (
                  <Link to={preview.to} className={cardTriggerClasses}>
                    {card}
                  </Link>
                ) : modal ? (
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => openModal(modal)}
                    className={cardTriggerClasses}
                  >
                    {card}
                  </button>
                ) : (
                  card
                )}
              </div>
            )
          })}
        </div>
      </div>

      <DecisionLogModal open={activeModal === 'decisionLog'} onClose={closeModal} />
      <ChangelogModal open={activeModal === 'changelog'} onClose={closeModal} />
      <HowIPlaySupportModal open={activeModal === 'howIPlaySupport'} onClose={closeModal} />
      <ContactModal open={activeModal === 'contact'} onClose={closeModal} />
    </>
  )
}

import type { RecommendationsTexts } from '../recommendations.i18n'

/** Key of a recommendation's copy in `RecommendationsTexts['items']`. */
export type RecommendationId = keyof RecommendationsTexts['items']

/** How the recommender related to me. Its label lives in `recommendations.relationships`. */
export type Relationship = keyof RecommendationsTexts['relationships']

/** Filter chip under the carousel. Its label lives in `recommendations.filters`. */
export type RecommendationFilter = keyof RecommendationsTexts['filters']

/** Every filter but `all`: the bucket a relationship falls into. */
export type RecommendationGroup = Exclude<RecommendationFilter, 'all'>

/**
 * A LinkedIn recommendation. Only locale-independent data lives here; the
 * recommender's role, the pull quote and the recommendation text live in the
 * i18n dictionaries under `recommendations.items[id]`.
 */
export interface Recommendation {
  id: RecommendationId
  name: string
  /** ISO date (YYYY-MM-DD) the recommendation was written. Format it per locale when rendering. */
  date: string
  relationship: Relationship
  /** LinkedIn profile picture, or `null` when the recommender has none. */
  photoUrl: string | null
  linkedinUrl: string
  /** Counted in the "VPs of Engineering" stat. */
  vpOfEngineering?: boolean
}

/** Which filter chip each relationship belongs to. */
export const relationshipGroup: Record<Relationship, RecommendationGroup> = {
  directManager: 'leaders',
  seniorNoManagement: 'leaders',
  directReport: 'ledByMe',
  juniorNoDirectReport: 'ledByMe',
  peerSameTeam: 'peers',
  colleagueOtherTeam: 'peers',
  client: 'clients',
}

/** Filter chips, in display order. */
export const recommendationFilters: RecommendationFilter[] = [
  'all',
  'leaders',
  'ledByMe',
  'peers',
  'clients',
]

/** Search param that holds the filter (`/recommendations?filter=led-by-me`). "All" has none. */
export const FILTER_PARAM = 'filter'

/** URL value of each filter. */
export const filterSlugs: Record<RecommendationFilter, string> = {
  all: 'all',
  leaders: 'leaders',
  ledByMe: 'led-by-me',
  peers: 'peers',
  clients: 'clients',
}

/** Recommendations shown under a filter, keeping the newest-first order. */
export function filterRecommendations(
  items: Recommendation[],
  filter: RecommendationFilter,
): Recommendation[] {
  return filter === 'all'
    ? items
    : items.filter((item) => relationshipGroup[item.relationship] === filter)
}

/** Newest first. */
export const recommendations: Recommendation[] = [
  {
    id: 'manuelPerche',
    name: 'Manuel Perche',
    date: '2026-11-10',
    relationship: 'directReport',
    photoUrl:
      'https://media.licdn.com/dms/image/v2/D4E03AQFawX3NRgugew/profile-displayphoto-shrink_100_100/profile-displayphoto-shrink_100_100/0/1678132877304?e=1797465600&v=beta&t=0CJoIsCwM8DwUMwso26THV2awJRijDeJ3VKzG5ZMrlY',
    linkedinUrl: 'https://www.linkedin.com/in/manuelperche/',
  },
  {
    id: 'ariWoods',
    name: 'Ari Woods',
    date: '2026-11-06',
    relationship: 'seniorNoManagement',
    vpOfEngineering: true,
    photoUrl:
      'https://media.licdn.com/dms/image/v2/D5603AQHs6wpUrHjzCQ/profile-displayphoto-scale_100_100/B56Z.0XyF9JoAY-/0/1785437563586?e=1797465600&v=beta&t=rjbIu-674jOSiKm4t36fUnJCuh6TLsalv4fAqxFe7fk',
    linkedinUrl: 'https://www.linkedin.com/in/ari-woods/',
  },
  {
    id: 'felipeSanchez',
    name: 'Felipe Sanchez',
    date: '2025-07-27',
    relationship: 'directReport',
    photoUrl:
      'https://media.licdn.com/dms/image/v2/D4E35AQGCswj0EBjmFw/profile-framedphoto-shrink_100_100/B4EaGsH4wVJEAc-/0/1793889111612?e=1796331600&v=beta&t=p9tq5Z7dFwVhHOvpUYb-0FcrOfjy7IGxWw5AKUHVu0U',
    linkedinUrl: 'https://www.linkedin.com/in/felipe-frontdev/',
  },
  {
    id: 'gerardoViteri',
    name: 'Gerardo Viteri',
    date: '2025-04-28',
    relationship: 'directManager',
    photoUrl:
      'https://media.licdn.com/dms/image/v2/D4E03AQFwp-KUMFOW1w/profile-displayphoto-shrink_100_100/B4EZU5H3EFHMAY-/0/1740420117395?e=1797465600&v=beta&t=qo2b7GyQCV2MDJ9eax0GUpZ9-8gf4k63abTSMMiJAys',
    linkedinUrl: 'https://www.linkedin.com/in/gerardoviteri/',
  },
  {
    id: 'brayanMora',
    name: 'Brayan Mora',
    date: '2025-04-12',
    relationship: 'directManager',
    vpOfEngineering: true,
    photoUrl:
      'https://media.licdn.com/dms/image/v2/D4E03AQFMmaBIpRolgA/profile-displayphoto-shrink_100_100/profile-displayphoto-shrink_100_100/0/1680453697013?e=1797465600&v=beta&t=mTrdT-SA6fBNRlQUSe294GDtvrVLRcz7vFAFmadWJ-g',
    linkedinUrl: 'https://www.linkedin.com/in/brayan-mora/',
  },
  {
    id: 'nataliCardozo',
    name: 'Natali Cardozo',
    date: '2024-02-29',
    relationship: 'peerSameTeam',
    photoUrl:
      'https://media.licdn.com/dms/image/v2/C4D03AQHfBuGHYNShkA/profile-displayphoto-shrink_100_100/profile-displayphoto-shrink_100_100/0/1619628974897?e=1797465600&v=beta&t=6qVxS81QhaRvk1s9yS8uwFH8oxKHFVZylVbYrxtRJno',
    linkedinUrl: 'https://www.linkedin.com/in/natalicardozo/',
  },
  {
    id: 'matiasRondan',
    name: 'Matias Rondan',
    date: '2024-02-27',
    relationship: 'directManager',
    photoUrl:
      'https://media.licdn.com/dms/image/v2/D4D03AQGWE7XyyfCWug/profile-displayphoto-shrink_100_100/profile-displayphoto-shrink_100_100/0/1725976525062?e=1797465600&v=beta&t=CEr_lkGcjTyB0mk8sq0RBI3pmWmd95c-wgH9AJuKtU4',
    linkedinUrl: 'https://www.linkedin.com/in/matias-rondan-7a592817a/',
  },
  {
    id: 'juanDavidFernandez',
    name: 'Juan David Fernandez Moreno',
    date: '2023-05-09',
    relationship: 'juniorNoDirectReport',
    photoUrl:
      'https://media.licdn.com/dms/image/v2/D4E03AQHZquZUPZHnxA/profile-displayphoto-scale_100_100/B4EZtQWa5qGYAg-/0/1766579614584?e=1797465600&v=beta&t=bJFD024AGNXtHgyzP5JifSOTk6dYv8jcdy5T0t0HbGM',
    linkedinUrl: 'https://www.linkedin.com/in/judfernandez/',
  },
  {
    id: 'felixBecker',
    name: 'Felix Becker',
    date: '2020-11-29',
    relationship: 'client',
    photoUrl:
      'https://media.licdn.com/dms/image/v2/D4E03AQEaYS45IqPW5Q/profile-displayphoto-shrink_100_100/B4EZdADHLHHcAY-/0/1749126247564?e=1797465600&v=beta&t=qtcW2_rAMI0wBv10qucFqPJsrleNbGNeU-fLsRiVSy8',
    linkedinUrl: 'https://www.linkedin.com/in/mr-felix-becker/',
  },
  {
    id: 'micheleGiannone',
    name: 'Michele Giannone',
    date: '2020-11-11',
    relationship: 'client',
    photoUrl: null,
    linkedinUrl: 'https://www.linkedin.com/in/michele-giannone-2984109/',
  },
  {
    id: 'carlosLlano',
    name: 'Carlos Alberto Llano Rodriguez',
    date: '2020-01-15',
    relationship: 'colleagueOtherTeam',
    photoUrl:
      'https://media.licdn.com/dms/image/v2/C4D03AQFIzRu9lkc72w/profile-displayphoto-shrink_100_100/profile-displayphoto-shrink_100_100/0/1517077793147?e=1797465600&v=beta&t=kGPIeftASVw3hYP_aJAKFi2Tqs0-B7tzYAZ4UhMaBuQ',
    linkedinUrl: 'https://www.linkedin.com/in/carlos-alberto-llano-rodriguez/',
  },
  {
    id: 'andreaMorales',
    name: 'Andrea Morales',
    date: '2020-01-12',
    relationship: 'colleagueOtherTeam',
    photoUrl:
      'https://media.licdn.com/dms/image/v2/D4E03AQEgoGfcQMuTDQ/profile-displayphoto-scale_100_100/B4EaHdOegFJ4AY-/0/1794712923024?e=1797465600&v=beta&t=YxD0fOp3-7JVmM5Y5gk0TdgwCxIlN4dEwDlGTcHTn7A',
    linkedinUrl: 'https://www.linkedin.com/in/andreamorales66922043/',
  },
  {
    id: 'claudiaMartinez',
    name: 'Claudia Patricia Martinez Saldarriaga',
    date: '2019-09-16',
    relationship: 'peerSameTeam',
    photoUrl:
      'https://media.licdn.com/dms/image/v2/D4E03AQHClI70uthpuQ/profile-displayphoto-scale_100_100/B4EaD9V6ziKsAc-/0/1790956779885?e=1797465600&v=beta&t=EXM95hNNbCdTDawSp0Zp6dHz8o7OR17PXhOk1YdxbiQ',
    linkedinUrl: 'https://www.linkedin.com/in/claupamar/',
  },
]

import type { HomeTexts } from '../home.i18n'

/** Key of a decision's copy in `HomeTexts['decisionLog']['items']`. */
export type DecisionId = keyof HomeTexts['decisionLog']['items']

/**
 * One entry of the decision log. Its title and body live in the i18n
 * dictionaries; the metadata below is the same in every language.
 */
export interface Decision {
  id: DecisionId
  /** Portfolio version the decision belongs to (see the changelog), e.g. "v4.0". */
  version: string
  company: string
  year?: number
}

export const decisions: Decision[] = [
  { id: 'buildVsBuy', version: 'v4.0', company: 'VETTX', year: 2024 },
  { id: 'qualityCalendar', version: 'v5.0', company: 'VETTX', year: 2025 },
  { id: 'launchDay', version: 'v5.0', company: 'VETTX' },
  { id: 'shipsDark', version: 'v3.0', company: 'Stanley Black & Decker', year: 2022 },
]

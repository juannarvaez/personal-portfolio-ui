import type { Texts } from '@/i18n'

/** Key of a position's copy in `Texts['home']['changelog']['positions']`. */
export type PositionId = keyof Texts['home']['changelog']['positions']

/** Key of a work location's label in `Texts['home']['changelog']['locations']`. */
export type LocationId = keyof Texts['home']['changelog']['locations']

/**
 * One position of the "Work experience" view, as listed on LinkedIn.
 * Its title and highlights live in the i18n dictionaries; the metadata
 * below is the same in every language.
 */
export interface Position {
  id: PositionId
  /** Employer. Its first letter is the company mark. */
  company: string
  /** Client the work was done for, when the employer is a consultancy. */
  client?: string
  /** ISO date (YYYY-MM-DD); only the month and year are shown. */
  start: string
  /** ISO date (YYYY-MM-DD). Omitted for the current position ("Present"). */
  end?: string
  location?: LocationId
}

/** Newest first. */
export const positions: Position[] = [
  { id: 'vettxFrontendLead', company: 'VETTX', start: '2025-11-01', location: 'remoteUs' },
  {
    id: 'vettxSeniorFrontend',
    company: 'VETTX',
    start: '2024-03-01',
    end: '2025-11-01',
    location: 'remoteUs',
  },
  {
    id: 'stanleySeniorFrontend',
    company: 'Globant',
    client: 'Stanley Black & Decker',
    start: '2022-04-01',
    end: '2024-03-01',
    location: 'cali',
  },
  {
    id: 'autosoftSeniorFrontend',
    company: 'Gorilla Logic',
    client: 'AutoSoft DMS',
    start: '2021-04-01',
    end: '2022-04-01',
    location: 'cali',
  },
  {
    id: 'eySeniorFrontend',
    company: 'Globant',
    client: 'Ernst & Young',
    start: '2021-03-01',
    end: '2021-04-01',
    location: 'medellin',
  },
  {
    id: 'eySemiSeniorFrontend',
    company: 'Globant',
    client: 'Ernst & Young',
    start: '2019-08-01',
    end: '2021-03-01',
    location: 'medellin',
  },
  {
    id: 'javerianaProfessor',
    company: 'Pontificia Universidad Javeriana Cali',
    start: '2019-06-01',
    end: '2019-12-01',
  },
  { id: 'cafetoFrontend', company: 'Cafeto Software', start: '2018-10-01', end: '2019-08-01' },
  { id: 'alertLogicFrontend', company: 'Alert Logic', start: '2017-08-01', end: '2018-08-01' },
  {
    id: 'bancoOccidenteIntern',
    company: 'Banco de Occidente',
    start: '2016-07-01',
    end: '2017-02-01',
  },
]

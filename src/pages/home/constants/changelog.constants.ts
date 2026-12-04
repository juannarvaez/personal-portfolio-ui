import type { HomeTexts } from '../home.i18n'

/** Key of a release's copy in `HomeTexts['changelog']['releases']`. */
export type ReleaseId = keyof HomeTexts['changelog']['releases']

/**
 * One career "release" in the changelog. Its title lives in the i18n
 * dictionaries; the metadata below is the same in every language.
 * A major version means more scope.
 */
export interface Release {
  id: ReleaseId
  /** e.g. "v5.0", "v1.x", "v6.0-beta". */
  version: string
  /** Companies and clients behind the release, in order (employer first). Empty while in progress. */
  organizations: string[]
  /** Year the release shipped. Omitted for the release still in progress. */
  year?: number
}

/** Newest first. */
export const releases: Release[] = [
  { id: 'strategyExecution', version: 'v6.0-beta', organizations: [] },
  { id: 'frontendLead', version: 'v5.0', organizations: ['VETTX'], year: 2025 },
  { id: 'deFactoLead', version: 'v4.0', organizations: ['VETTX'], year: 2024 },
  {
    id: 'clientTrust',
    version: 'v3.0',
    organizations: ['Globant', 'Stanley Black & Decker'],
    year: 2022,
  },
  {
    id: 'legacyRefactor',
    version: 'v2.1',
    organizations: ['Gorilla Logic', 'AutoSoft DMS'],
    year: 2021,
  },
  { id: 'leading', version: 'v2.0', organizations: ['Globant', 'Ernst & Young'], year: 2019 },
  {
    id: 'firstDeploy',
    version: 'v1.x',
    organizations: ['Alert Logic', 'Cafeto', 'Javeriana'],
    year: 2017,
  },
  {
    id: 'preRelease',
    version: 'v0.x',
    organizations: ['Univalle', 'Banco de Occidente'],
    year: 2012,
  },
]

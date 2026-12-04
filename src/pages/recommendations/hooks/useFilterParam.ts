import { useSearchParams } from 'react-router'
import {
  FILTER_PARAM,
  filterSlugs,
  recommendationFilters,
  type RecommendationFilter,
} from '../constants/recommendations.constants'

/**
 * The relationship filter, kept in the URL so a reload keeps it and a link
 * can share it (`/recommendations?filter=led-by-me`). A missing or unknown
 * value means "all".
 *
 * Changing the filter replaces the history entry: it refines the page, so
 * Back leaves the page instead of stepping through filters.
 */
export function useFilterParam(): [RecommendationFilter, (next: RecommendationFilter) => void] {
  const [searchParams, setSearchParams] = useSearchParams()
  const value = searchParams.get(FILTER_PARAM)
  const filter = recommendationFilters.find((f) => filterSlugs[f] === value) ?? 'all'

  const setFilter = (next: RecommendationFilter) => {
    setSearchParams(
      (params) => {
        if (next === 'all') params.delete(FILTER_PARAM)
        else params.set(FILTER_PARAM, filterSlugs[next])
        return params
      },
      { replace: true, preventScrollReset: true },
    )
  }

  return [filter, setFilter]
}

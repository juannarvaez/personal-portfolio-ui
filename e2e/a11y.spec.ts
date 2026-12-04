import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

/**
 * Whole pages checked with axe in a real browser. Components are covered by
 * their stories; pages have none, so they are checked here (standards, section 7).
 */

/** WCAG 2.2 AA, the project's target. */
const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

// Still frames: animations in progress can make color checks flaky
test.use({ contextOptions: { reducedMotion: 'reduce' } })

/** One line per violated rule, so a failure reads as a list. */
async function axeViolations(page: Page): Promise<string[]> {
  const { violations } = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()
  return violations.map(
    (violation) => `${violation.id}: ${violation.help} (${violation.nodes.length} elements)`,
  )
}

test('the home page has no accessibility violations', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  expect(await axeViolations(page)).toEqual([])
})

test('the home page with a modal open has no accessibility violations', async ({ page }) => {
  await page.goto('/?modal=changelog')
  await expect(page.getByRole('dialog', { name: 'Changelog' })).toBeVisible()
  expect(await axeViolations(page)).toEqual([])
})

test('the recommendations page has no accessibility violations', async ({ page }) => {
  await page.goto('/recommendations')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  expect(await axeViolations(page)).toEqual([])
})

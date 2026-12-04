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

test('glass turns solid for reduced transparency and more contrast', async ({ page }) => {
  // Playwright has no option for prefers-reduced-transparency, so set both through CDP
  const cdp = await page.context().newCDPSession(page)
  const prefer = (name: string, value: string) =>
    cdp.send('Emulation.setEmulatedMedia', { features: [{ name, value }] })

  await page.goto('/?modal=contact')
  const dialog = page.getByRole('dialog', { name: 'Contact' })
  // The modal's glass layer, and a line of secondary text on it
  const panel = dialog.locator('.bg-glass-panel')
  const location = dialog.getByText(/Cali, Colombia/)
  const backgroundOf = () => panel.evaluate((el) => getComputedStyle(el).backgroundColor)
  const colorOf = () => location.evaluate((el) => getComputedStyle(el).color)

  expect(await backgroundOf()).toMatch(/\/ 0\.4\)|, 0\.4\)/) // glass/panel, 40% white

  await test.step('reduced transparency', async () => {
    await prefer('prefers-reduced-transparency', 'reduce')
    expect(await backgroundOf()).toBe('rgb(230, 236, 245)') // surface-mist
  })

  await test.step('more contrast', async () => {
    await prefer('prefers-contrast', 'more')
    expect(await backgroundOf()).toBe('rgb(230, 236, 245)')
    expect(await colorOf()).toBe('rgb(18, 26, 44)') // text-primary instead of text-secondary
    // With solid surfaces, axe can measure the contrast that glass hides from it
    expect(await axeViolations(page)).toEqual([])
  })
})

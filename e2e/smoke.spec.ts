import { expect, test } from '@playwright/test'

/** Home cards that open a modal, and the `?modal=` value each one sets. */
const MODALS = [
  { card: 'Decision log', slug: 'decision-log' },
  { card: 'Changelog', slug: 'changelog' },
  { card: 'How I play support', slug: 'how-i-play-support' },
  { card: 'Contact', slug: 'contact' },
] as const

test('the home page loads without errors', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })

  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/I play support\.\s*Teams win\./)
  expect(errors).toEqual([])
})

test('each home card opens its modal, and Escape closes it', async ({ page }) => {
  await page.goto('/')
  for (const { card, slug } of MODALS) {
    await test.step(card, async () => {
      await page.getByRole('button', { name: new RegExp(`^${card}`) }).click()
      const dialog = page.getByRole('dialog', { name: card })
      await expect(dialog).toBeVisible()
      await expect(page).toHaveURL(`/?modal=${slug}`)

      await page.keyboard.press('Escape')
      await expect(dialog).toBeHidden()
      await expect(page).toHaveURL('/')
    })
  }
})

test('a shared link opens a modal, and closing it stays on the page', async ({ page }) => {
  await page.goto('/?modal=contact')
  const dialog = page.getByRole('dialog', { name: 'Contact' })
  await expect(dialog).toBeVisible()

  await dialog.getByRole('button', { name: 'Close' }).click()
  await expect(dialog).toBeHidden()
  await expect(page).toHaveURL('/')
})

test('the language switches to Spanish and survives a reload', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('switch', { name: 'Spanish' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Juego de soporte/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'es')

  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Juego de soporte/)
})

test('recommendations load lazily and keep the filter in the URL', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /^What teammates say/ }).click()
  await expect(page).toHaveURL('/recommendations')
  await expect(page.getByRole('heading', { level: 1, name: 'What teammates say' })).toBeVisible()

  await page.getByRole('button', { name: /^Clients/ }).click()
  await expect(page).toHaveURL('/recommendations?filter=clients')
  await page.reload()
  await expect(page.getByRole('button', { name: /^Clients/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})

test('an unknown URL goes back home', async ({ page }) => {
  await page.goto('/does-not-exist')
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})

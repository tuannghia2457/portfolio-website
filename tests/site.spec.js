import { test, expect } from '@playwright/test'

const fits = page => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)

for (const width of [1280, 768, 390, 320]) {
  test(`homepage is one page with working anchors at ${width}px`, async ({ page }) => {
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1, name: 'Nghia Tran' })).toBeVisible()
    await expect(page.locator('#research article')).toHaveCount(4)
    expect(await fits(page)).toBe(true)
    for (const link of await page.getByRole('navigation').getByRole('link').all()) {
      await link.click()
      const target = await link.getAttribute('href')
      await expect(page.locator(target).getByRole('heading', { level: 2 })).toBeInViewport()
      expect(new URL(page.url()).pathname).toBe('/')
    }
    expect(errors).toEqual([])
  })
}

test('a link to an entry opens the page at that entry', async ({ page }) => {
  await page.goto('/#aquaguard')
  await expect(page.getByRole('heading', { name: 'AquaGuard' })).toBeInViewport()
})

test('the skip link is the first tab stop and moves focus to the content', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
})

test('the 43030 coursework page still works and the homepage does not link to it', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.locator('a[href*="43030"]')).toHaveCount(0)
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/43030')
  await expect(page.locator('.goal')).toHaveCount(5)
  expect(await fits(page)).toBe(true)
  await page.locator('#goal-2').getByRole('link', { name: 'Innate project summary' }).click()
  await expect(page.getByRole('heading', { name: 'Innate' })).toBeInViewport()
})

test('/admin asks for sign-in or says storage is not configured, and is not linked from the homepage', async ({ page }) => {
  await page.goto('/admin')
  await expect(page.getByRole('heading', { name: 'Saved smiles' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Sign in' }).or(page.getByText('Smile storage isn’t configured'))).toBeVisible()
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.locator('a[href*="admin"]')).toHaveCount(0)
})

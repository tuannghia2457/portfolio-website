import { test, expect } from '@playwright/test'

const fits = page => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)

for (const width of [1280, 768, 390, 320]) {
  test(`homepage is one page with working anchors at ${width}px`, async ({ page }) => {
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1, name: 'Tuan Nghia' })).toBeVisible()
    await expect(page.locator('#research article')).toHaveCount(4)
    await expect(page.locator('#achievements li')).toHaveCount(7)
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

for (const path of ['/#aquaguard', '/43030#gnss']) {
  test(`a direct link to ${path} opens at that entry`, async ({ browser }) => {
    const page = await browser.newPage({ reducedMotion: 'no-preference' })
    await page.goto(path)
    const entry = page.locator(path.slice(path.indexOf('#')))
    await expect.poll(async () => (await entry.boundingBox())?.y).toBeLessThan(110)
    expect((await entry.boundingBox()).y).toBeGreaterThan(60)
    await page.close()
  })
}

test('the skip link is the first tab stop and moves focus to the content', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
})

test('the CV link opens a PDF', async ({ page }) => {
  await page.goto('/')
  const href = await page.locator('#top').getByRole('link', { name: 'CV' }).getAttribute('href')
  expect((await page.request.get(href)).headers()['content-type']).toContain('application/pdf')
})

for (const width of [1280, 768, 320]) {
  test(`the 43030 web is complete and separate from the homepage at ${width}px`, async ({ page }) => {
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.locator('a[href*="43030"]')).toHaveCount(0)
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/43030')
    await expect(page.getByRole('heading', { level: 1, name: 'Professional learning portfolio' })).toBeVisible()
    await expect(page.locator('#goals .entry')).toHaveCount(5)
    await expect(page.locator('#evidence .entry')).toHaveCount(6)
    await expect(page.locator('#certificates .rows > li')).toHaveCount(6)
    await expect(page.locator('#awards li')).toHaveCount(7)
    await expect(page.locator('#next li')).toHaveCount(5)
    expect(await fits(page)).toBe(true)
    await page.locator('#goal-2').getByRole('link', { name: 'Innate project page' }).click()
    await expect(page.locator('#innate').getByRole('heading', { name: 'Innate', exact: true })).toBeInViewport()
    expect(new URL(page.url()).pathname).toBe('/43030')
    expect(errors).toEqual([])
  })
}

test('/admin asks for sign-in or says storage is not configured, and is not linked from the homepage', async ({ page }) => {
  await page.goto('/admin')
  await expect(page.getByRole('heading', { name: 'Saved smiles' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Sign in' }).or(page.getByText('Smile storage isn’t configured'))).toBeVisible()
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.locator('a[href*="admin"]')).toHaveCount(0)
})

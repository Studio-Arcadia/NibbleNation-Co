import { expect, test } from '@playwright/test'

const PAGES = ['/', '/about', '/menu', '/contact']
const pathEnd = (path) => (path === '/' ? '/' : path)

test.beforeEach(async ({ context }) => {
  // Never leave for WhatsApp during tests.
  await context.route('https://wa.me/**', (route) => route.fulfill({ body: 'wa stub' }))
})

test('every page has its own title, canonical and JSON-LD, and no console errors', async ({ page }) => {
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  const titles = new Set()
  for (const path of PAGES) {
    await page.goto(path, { waitUntil: 'networkidle' })
    titles.add(await page.title())
    const canonical = await page.locator('link[rel=canonical]').getAttribute('href')
    expect(canonical.endsWith(pathEnd(path))).toBe(true)
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1)
  }
  expect(titles.size).toBe(PAGES.length)
  expect(errors).toEqual([])
})

test('old hash links land on the real page', async ({ page }) => {
  await page.goto('/#/menu', { waitUntil: 'networkidle' })
  await expect(page).toHaveURL(/\/menu$/)
  await expect(page).toHaveTitle(/^Menu/)
})

test('pages are readable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  for (const path of PAGES) {
    await page.goto(path)
    await expect(page.locator('h1')).toHaveCount(1)
    expect((await page.locator('#root').innerText()).length).toBeGreaterThan(300)
  }
  await context.close()
})

test('keyboard works straight after load', async ({ page, isMobile }) => {
  test.skip(isMobile, 'phones have no Page Down')
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.keyboard.press('Tab')
  await expect(page.locator(':focus')).toHaveText('Skip to content')
  await page.evaluate(() => document.activeElement.blur())
  await page.keyboard.press('PageDown')
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0)
  await page.keyboard.press('End')
  await page.keyboard.press('Home')
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
})

test('no text below the hero is held invisible after scrolling the homepage', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  for (let y = 0; y < 6000; y += 400) await page.evaluate((top) => window.scrollTo(0, top), y)
  await page.waitForTimeout(600)
  const hidden = await page.evaluate(() => {
    const hero = document.querySelector('section')
    return [...document.querySelectorAll('body *')]
      .filter((el) => !hero.contains(el) && el.textContent.trim() && el.children.length <= 3)
      .filter((el) => Number(getComputedStyle(el).opacity) < 0.05 && el.getBoundingClientRect().height > 0)
      .map((el) => el.textContent.trim().slice(0, 30))
  })
  expect(hidden).toEqual([])
})

test('order: add to order, change quantity, send on WhatsApp; the cart survives a reload', async ({ page, context }) => {
  await page.goto('/menu', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: '500 ml' }).click()
  await page.getByRole('button', { name: 'Add to Order' }).click()
  const cart = page.getByRole('dialog')
  await cart.getByRole('button', { name: 'Add one Pine Fusion (500 ml)' }).click()
  await expect(cart).toContainText('₵40')
  const popup = context.waitForEvent('page')
  await cart.getByRole('button', { name: 'Order via WhatsApp' }).click()
  const message = decodeURIComponent((await popup).url())
  expect(message).toContain('Pine Fusion (500 ml) x2')
  expect(message).toContain('Total: ₵40')
  await page.reload({ waitUntil: 'networkidle' })
  await expect(page.locator('header')).toContainText('2')
})

test('first visit: Order Now offers WhatsApp, and the homepage links to it', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Order Now' }).first().click()
  await expect(page.getByRole('dialog').getByRole('button', { name: 'Order on WhatsApp' })).toBeVisible()
  await page.keyboard.press('Escape')
  expect(await page.locator('a[href^="https://wa.me/233247103037"]').count()).toBeGreaterThanOrEqual(2)
})

test('contact form opens WhatsApp with the details', async ({ page, context }) => {
  await page.goto('/contact', { waitUntil: 'networkidle' })
  await page.fill('#contact-name', 'Test Name')
  await page.fill('#contact-handle', '0240000000')
  const popup = context.waitForEvent('page')
  await page.getByRole('button', { name: 'Send on WhatsApp' }).click()
  const message = decodeURIComponent((await popup).url())
  expect(message).toContain('Your Name: Test Name')
  expect(message).toContain('Phone / Snapchat: 0240000000')
  await expect(page.getByText('Almost done')).toBeVisible()
})

test('menu dots are named buttons', async ({ page }) => {
  await page.goto('/menu', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Samosa', exact: true }).click()
  await expect(page.locator('h2', { hasText: /^Samosa$/ })).toBeVisible()
})

const slideTitle = (page) => page.locator('section').first().locator('h2').first().textContent()

test('hero slides change every 3 s, even with the mouse over them', async ({ page, isMobile }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  if (!isMobile) await page.mouse.move(700, 450)
  const first = await slideTitle(page)
  await expect.poll(() => slideTitle(page), { timeout: 6000 }).not.toBe(first)
})

test('hero slides stay still under reduced motion', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto('/', { waitUntil: 'networkidle' })
  const first = await slideTitle(page)
  await page.waitForTimeout(4000)
  expect(await slideTitle(page)).toBe(first)
  await context.close()
})

test('the hero shows the product photo on a tablet', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 800, height: 1000 } })
  await page.goto('/', { waitUntil: 'networkidle' })
  await expect(page.locator('section').first().locator('img[alt="Pine Fusion"]')).toBeVisible()
  await page.close()
})

test('sitemap lists every page with a date; robots.txt and llms.txt are served', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  for (const path of PAGES) {
    expect(sitemap).toMatch(new RegExp(`${pathEnd(path)}</loc><lastmod>\\d{4}-\\d{2}-\\d{2}</lastmod>`))
  }
  expect((await request.get('/robots.txt')).ok()).toBe(true)
  expect(await (await request.get('/llms.txt')).text()).toContain('8 am – 5 pm')
})

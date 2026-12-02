/**
 * Performance budgets. Run after `vite build` (dist/ must exist).
 *
 *   node scripts/budgets.mjs --static   no browser: every shipped image ≤ 200 kB, entry JS (gzip),
 *                                       font families declared. Part of `npm run build`, so a
 *                                       breach fails the build (and the Vercel deploy).
 *   npm run budgets                     the static checks, plus, in a real browser from a cold cache:
 *                                       image bytes for a full scroll of the homepage at 1440 and
 *                                       390 px, and the font families actually loaded on every page.
 *
 * The browser checks need Playwright. It is not a dependency of this project yet (TODO(owner):
 * approve `npm i -D playwright`); until then point PLAYWRIGHT_MODULE at an installed copy, e.g.
 * PLAYWRIGHT_MODULE=../arcadia_web/node_modules/playwright/index.mjs npm run budgets
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { gzipSync } from 'node:zlib'

const KB = 1024
const LIMITS = {
  /** Any single image file the site ships. */
  imageFile: 200 * KB,
  /** Entry JS, gzip. TODO: tighten once framer-motion is trimmed (LazyMotion) or pages are split. */
  entryJs: 135 * KB,
  /** Font families. Today's brand uses 7; the audit (F20) proposes 2–3, an owner decision. */
  fontFamilies: 7,
  /** Image bytes transferred for a full scroll of the homepage, cold cache, per viewport. */
  homeImages: 300 * KB, // 110 kB at 1440 and 58 kB at 390 on 2026-12-02
}
/** Every page, for the font check. */
export const ROUTES = ['/', '/#/about', '/#/menu', '/#/contact'] // HashRouter for now

const results = []
const check = (label, value, limit, format = kb, detail = '') =>
  results.push({ label, value, limit, ok: value <= limit, text: `${format(value)} / limit ${format(limit)}`, detail })
const kb = (bytes) => `${(bytes / KB).toFixed(1)} kB`
const count = (n) => String(n)

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(join(dir, d.name)) : [join(dir, d.name)],
  )
}

// --- Static checks -----------------------------------------------------------------------------
const files = walk('dist')
const images = files.filter((f) => /\.(avif|webp|png|jpe?g|gif|svg)$/i.test(f))
const biggest = images.map((f) => ({ f, size: statSync(f).size })).sort((a, b) => b.size - a.size)
const over = biggest.filter((i) => i.size > LIMITS.imageFile)
check('Largest image file', biggest[0]?.size ?? 0, LIMITS.imageFile, kb, over.map((i) => i.f).join(', ') || biggest[0]?.f)

const html = readFileSync('dist/index.html', 'utf8')
const entry = html.match(/<script[^>]+type="module"[^>]+src="\/([^"]+\.js)"/)?.[1]
if (!entry) throw new Error('budgets: entry script not found in dist/index.html (run vite build first)')
check('Entry JS (gzip)', gzipSync(readFileSync(join('dist', entry))).length, LIMITS.entryJs, kb, entry)

const css = files.filter((f) => f.endsWith('.css')).map((f) => readFileSync(f, 'utf8')).join('\n')
const declared = new Set([...css.matchAll(/@font-face\s*\{[^}]*font-family:\s*['"]?([^;'"]+)/g)].map((m) => m[1]))
check('Font families declared', declared.size, LIMITS.fontFamilies, count, [...declared].join(', '))
if (/fonts\.googleapis\.com/.test(html)) results.push({ label: 'Fonts self-hosted', ok: false, text: 'index.html still links Google Fonts' })

// --- Browser checks ----------------------------------------------------------------------------
async function browserChecks() {
  let playwright
  try {
    playwright = await import(
      process.env.PLAYWRIGHT_MODULE ? pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href : 'playwright'
    )
  } catch {
    results.push({ label: 'Browser budgets', ok: false, text: 'Playwright not found (see the header of scripts/budgets.mjs)' })
    return
  }
  const { preview } = await import('vite')
  const port = 4175
  const base = `http://localhost:${port}`
  const server = await preview({ preview: { port, strictPort: true }, logLevel: 'error', configLoader: 'native' })
  const browser = await playwright.chromium.launch()
  const scrollThrough = async (page) => {
    await page.evaluate(async () => {
      for (let y = 0; y <= document.documentElement.scrollHeight; y += 300) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 80))
      }
    })
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(400)
  }
  try {
    for (const [width, height] of [[1440, 900], [390, 844]]) {
      const context = await browser.newContext({ viewport: { width, height } }) // new context = cold cache
      const page = await context.newPage()
      const sizes = []
      page.on('requestfinished', (request) => {
        if (request.resourceType() === 'image') sizes.push(request.sizes().then((s) => s.responseBodySize))
      })
      await page.goto(`${base}/`, { waitUntil: 'networkidle' })
      await scrollThrough(page)
      const values = await Promise.all(sizes)
      check(`Homepage images, full scroll at ${width}px`, values.reduce((a, b) => a + b, 0), LIMITS.homeImages, kb, `${values.length} images`)
      await context.close()
    }

    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
    const page = await context.newPage()
    const families = new Set()
    for (const route of ROUTES) {
      await page.goto(base + route, { waitUntil: 'networkidle' })
      await scrollThrough(page)
      const loaded = await page.evaluate(async () => {
        await document.fonts.ready
        return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, ''))
      })
      loaded.forEach((family) => families.add(family))
    }
    check('Font families loaded (all pages)', families.size, LIMITS.fontFamilies, count, [...families].sort().join(', '))
    await context.close()
  } finally {
    await browser.close()
    await new Promise((r) => server.httpServer.close(r))
  }
}

if (!process.argv.includes('--static')) await browserChecks()

console.log('\nPerformance budgets')
for (const r of results) console.log(`  ${r.ok ? 'PASS' : 'FAIL'}  ${r.label}: ${r.text}${r.detail ? `  (${r.detail})` : ''}`)
if (results.some((r) => !r.ok)) {
  console.error('\nOver budget. Fix the cause; raise a limit only with a reason in this file.')
  process.exit(1)
}

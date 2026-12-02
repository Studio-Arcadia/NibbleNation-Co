/**
 * Runs after `vite build`. Writes one complete HTML file per page (dist/menu.html is served at /menu
 * by vercel.json's cleanUrls), plus dist/sitemap.xml and dist/llms.txt, all from src/content.
 * Crawlers and visitors without JavaScript get the whole page; the browser then hydrates it.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const SSR_DIR = 'node_modules/.cache/nibble-ssr'

await build({
  configLoader: 'native',
  logLevel: 'error',
  build: { ssr: 'src/entry-server.jsx', outDir: SSR_DIR, emptyOutDir: true, copyPublicDir: false },
})
const { render, sitemap, llmsTxt, PAGES } = await import(pathToFileURL(resolve(SSR_DIR, 'entry-server.js')).href)

const template = readFileSync('dist/index.html', 'utf8')
const ROOT = '<div id="root"></div>'
if (!template.includes(ROOT)) throw new Error(`prerender: ${ROOT} not found in dist/index.html`)

/** Head tags React emitted inside the body markup (there is no <html> in the app), moved to <head>. */
const HEAD_TAG = /<title[^>]*>.*?<\/title>|<meta [^>]*>|<link [^>]*>/gs

function page(path) {
  const tags = []
  const body = render(path).replace(HEAD_TAG, (tag) => {
    tags.push(tag)
    return ''
  })
  if (!tags.some((tag) => tag.startsWith('<title'))) throw new Error(`prerender: ${path} rendered no <title>`)
  if (!body.includes('<h1')) throw new Error(`prerender: ${path} rendered no <h1>`)
  if (!body.includes('application/ld+json')) throw new Error(`prerender: ${path} rendered no JSON-LD`)
  return template
    .replace('</head>', () => `  ${tags.join('\n    ')}\n  </head>`)
    .replace(ROOT, () => `<div id="root">${body}</div>`)
}

function write(file, text) {
  const target = join('dist', file)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, text)
}

/** Per-page dates from src/generated/lastmod.json (kept current by the pre-commit hook). */
function lastModified() {
  if (!existsSync('src/generated/lastmod.json')) {
    console.warn('prerender: no src/generated/lastmod.json, so the sitemap has no <lastmod>')
    return {}
  }
  return JSON.parse(readFileSync('src/generated/lastmod.json', 'utf8'))
}

for (const { path } of PAGES) write(path === '/' ? 'index.html' : `${path.slice(1)}.html`, page(path))
write('sitemap.xml', sitemap(lastModified()))
write('llms.txt', llmsTxt())
rmSync(SSR_DIR, { recursive: true, force: true })
console.log(`prerendered ${PAGES.length} pages, sitemap.xml and llms.txt`)

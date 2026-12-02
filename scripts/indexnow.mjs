/**
 * Tells IndexNow (Bing, Yandex, Seznam, Naver…; shared with each other) which pages changed, so they
 * are re-crawled soon. Run it AFTER a deploy is live, never before: the engines fetch the key file
 * and the pages from the live site.
 *
 *   npm run indexnow                        every page in the live sitemap
 *   npm run indexnow -- --since 2026-11-30  only pages whose <lastmod> is on or after that date
 *   npm run indexnow -- contact menu        just these pages (home is `/`; a leading slash is optional,
 *                                           but Git Bash rewrites `/menu` into a Windows path, so leave it off)
 *   npm run indexnow -- --dry-run …         print what would be sent, send nothing
 *
 * The key is the name (and the content) of public/<key>.txt, served at the site root.
 */
import { readdirSync, readFileSync } from 'node:fs'

const HOST = 'nibble-nation-co.vercel.app' // TODO(owner): change with SITE.url in src/content/site.js
const ORIGIN = `https://${HOST}`
const ENDPOINT = 'https://api.indexnow.org/indexnow'

const keyFile = readdirSync('public').find((name) => /^[a-f0-9]{32}\.txt$/.test(name))
if (keyFile === undefined) throw new Error('indexnow: no public/<32 hex>.txt key file')
const key = readFileSync(`public/${keyFile}`, 'utf8').trim()

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const sinceAt = args.indexOf('--since')
const since = sinceAt === -1 ? null : args[sinceAt + 1]
if (since !== null && !/^\d{4}-\d{2}-\d{2}$/.test(since ?? '')) throw new Error('indexnow: --since needs a date like 2026-11-30')
const paths = args
  .filter((arg, index) => !arg.startsWith('--') && args[index - 1] !== '--since')
  .map((arg) => (arg === '/' ? '/' : `/${arg.replace(/^\/+/, '')}`))
const unsafe = paths.find((path) => !/^\/[a-z0-9/#-]*$/i.test(path))
if (unsafe !== undefined) throw new Error(`indexnow: "${unsafe}" doesn't look like a page on this site`)

let urls
if (paths.length > 0) {
  urls = paths.map((path) => `${ORIGIN}${path === '/' ? '/' : path}`)
} else {
  const response = await fetch(`${ORIGIN}/sitemap.xml`)
  if (!response.ok) throw new Error(`indexnow: live sitemap answered ${response.status}`)
  const xml = await response.text()
  urls = [...xml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?<\/url>/g)]
    .filter(([, , lastmod]) => since === null || (lastmod !== undefined && lastmod >= since))
    .map(([, loc]) => loc)
}

if (urls.length === 0) {
  console.log('indexnow: nothing to send')
  process.exit(0)
}

const body = { host: HOST, key, keyLocation: `${ORIGIN}/${keyFile}`, urlList: urls }
console.log(`indexnow: ${dryRun ? 'would send' : 'sending'} ${urls.length} URL(s):\n  ${urls.join('\n  ')}`)
if (dryRun) process.exit(0)

const response = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
})
// 200 = accepted, 202 = accepted while the key is being checked; anything else is a problem.
console.log(`indexnow: ${response.status} ${response.statusText}`)
if (response.status !== 200 && response.status !== 202) {
  console.error(await response.text())
  process.exit(1)
}

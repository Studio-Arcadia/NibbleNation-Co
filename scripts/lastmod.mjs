/**
 * Writes src/generated/lastmod.json: the date each page's content last changed, for the sitemap's
 * <lastmod>. Vercel builds without git history, so the dates are worked out here and committed.
 *
 * Run by the pre-commit hook (.githooks/pre-commit, installed by `npm install` via "prepare"):
 * a page whose sources are in the commit being made gets today's date; others keep the date of
 * their last commit.
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'

import { PAGES } from '../src/content/site.js'

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
const staged = new Set(git('diff', '--cached', '--name-only').split('\n').filter(Boolean))
const today = new Date().toISOString().slice(0, 10)

const dates = {}
for (const { path, sources } of PAGES) {
  const files = [...sources, 'src/content/site.js']
  dates[path] = files.some((f) => staged.has(f)) ? today : git('log', '-1', '--format=%cs', '--', ...files) || today
}
mkdirSync('src/generated', { recursive: true })
writeFileSync('src/generated/lastmod.json', JSON.stringify(dates, null, 2) + '\n')
console.log('lastmod:', JSON.stringify(dates))

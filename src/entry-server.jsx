// Server entry for scripts/prerender.mjs: renders one page to HTML.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'

import App from './App.jsx'

export { PAGES, llmsTxt, sitemap } from './content/site.js'

export function render(path) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}

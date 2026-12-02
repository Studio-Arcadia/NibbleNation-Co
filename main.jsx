import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import App from './src/App.jsx'
import './src/fonts.css'
import './src/index.css'

// Old links used hash URLs (/#/menu). Send them to the real page without a reload. The HTML that
// arrived is the homepage's, so that page is rendered fresh instead of hydrated.
const fromHashUrl = window.location.hash.startsWith('#/')
if (fromHashUrl) window.history.replaceState(null, '', window.location.hash.slice(1) || '/')

const container = document.getElementById('root')
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)

// Pages are prerendered (scripts/prerender.mjs); hydrate them. `vite dev` serves an empty root.
if (container.hasChildNodes() && !fromHashUrl) hydrateRoot(container, app)
else {
  container.replaceChildren()
  createRoot(container).render(app)
}

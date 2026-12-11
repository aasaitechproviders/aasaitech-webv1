import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'
import { PRODUCTS } from './data/content.js'
import { SERVICE_PAGES } from './data/services.js'

// Every URL that gets its own static HTML file at build time.
export const ROUTES = [
  '/',
  '/products',
  '/about',
  '/contact',
  ...PRODUCTS.map((p) => `/products/${p.slug}`),
  '/services',
  ...SERVICE_PAGES.map((s) => `/services/${s.slug}`),
]

// Renders one URL to HTML and returns the page's <head> tags from <SEO />.
export function render(url) {
  const helmetContext = {}
  const html = renderToString(
    <React.StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </React.StrictMode>
  )
  const { helmet } = helmetContext
  const head = [helmet.title, helmet.meta, helmet.link, helmet.script]
    .map((part) => part.toString())
    .filter(Boolean)
    .join('\n    ')
  return { html, head }
}

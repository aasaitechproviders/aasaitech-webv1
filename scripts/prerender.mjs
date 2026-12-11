// Writes a real, fully rendered HTML file for every route after `vite build`,
// so search engines and link previews see each page's text, title,
// description, canonical and structured data without running JavaScript.
//
// Output (Cloudflare Pages serves /about from about.html, and so on):
//   dist/index.html, dist/products.html, dist/about.html, dist/contact.html,
//   dist/products/<slug>.html, and dist/404.html for unknown URLs.

import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const ssrDir = resolve(root, 'dist-ssr')

const template = readFileSync(resolve(dist, 'index.html'), 'utf8')
if (!template.includes('<div id="root"></div>')) {
  throw new Error('[prerender] dist/index.html has no empty <div id="root"></div> to fill')
}

const { render, ROUTES } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)

function page(url) {
  const { html, head } = render(url)
  return template
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
}

function fileFor(url) {
  if (url === '/') return 'index.html'
  return `${url.replace(/^\//, '')}.html`
}

const outputs = [...ROUTES.map((url) => [url, fileFor(url)]), ['/404', '404.html']]

for (const [url, file] of outputs) {
  const out = resolve(dist, file)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, page(url))
  console.log(`[prerender] ${url} -> dist/${file}`)
}

rmSync(ssrDir, { recursive: true, force: true })

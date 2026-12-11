import { Helmet } from 'react-helmet-async'

const ORIGIN = 'https://www.aasaitech.in'

const DEFAULT_TITLE = 'AI Software Development Company in Tamil Nadu | Aasai Tech'
const DEFAULT_DESCRIPTION =
  'Aasai Tech builds AI products and custom software: RAG chatbots, virtual try-on, AI agents, web and mobile apps. A DPIIT-recognized startup in Tamil Nadu.'

// Per-page <head> tags. The prerender step (scripts/prerender.mjs) bakes these
// into each page's static HTML so crawlers see them without running JavaScript.
//
// - title:     short page name, rendered as "<title> | Aasai Tech"
// - fullTitle: exact title to use as-is (for keyword-led titles)
// - jsonLd:    one object or an array of schema.org objects for this page
export default function SEO({ title, fullTitle, description, path = '/', image, jsonLd }) {
  const finalTitle = fullTitle || (title ? `${title} | Aasai Tech` : DEFAULT_TITLE)
  const url = `${ORIGIN}${path === '/' ? '/' : path}`
  const img = image || `${ORIGIN}/images/logo.png`
  const desc = description || DEFAULT_DESCRIPTION
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []

  return (
    <Helmet>
      <title>{finalTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={img} />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
      ))}
    </Helmet>
  )
}

export { ORIGIN }

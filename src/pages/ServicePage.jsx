import { useParams, Link, Navigate } from 'react-router-dom'
import { useState } from 'react'
import useReveal from '../hooks/useReveal.js'
import SEO, { ORIGIN } from '../components/SEO.jsx'
import BgIcons from '../components/BgIcons.jsx'
import { SERVICE_PAGES } from '../data/services.js'
import './SimplePage.css'
import './ProductPage.css'
import './Services.css'

// Structured data for one service page: the Service itself, its FAQ and
// a breadcrumb trail. The provider points at the Organization in index.html.
function serviceJsonLd(s) {
  const url = `${ORIGIN}/services/${s.slug}`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.name,
      serviceType: s.name,
      description: s.seo.description,
      url,
      provider: { '@id': `${ORIGIN}/#org` },
      areaServed: { '@type': 'Country', name: 'India' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: s.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${ORIGIN}/services` },
        { '@type': 'ListItem', position: 3, name: s.name, item: url },
      ],
    },
  ]
}

export default function ServicePage() {
  const { slug } = useParams()
  const [openFaq, setOpenFaq] = useState(0)
  useReveal([slug])
  const s = SERVICE_PAGES.find((x) => x.slug === slug)
  if (!s) return <Navigate to="/services" replace />
  const others = SERVICE_PAGES.filter((x) => x.slug !== s.slug)

  return (
    <div className="sp svc-page">
      <SEO fullTitle={s.seo.title} description={s.seo.description} path={`/services/${s.slug}`} jsonLd={serviceJsonLd(s)} />

      <section className="sp-hero ibg">
        <div className="sp-hero-bg" aria-hidden />
        <BgIcons icons={[s.icon, 'fa-code', 'fa-brain', 'fa-cloud', 'fa-server', 'fa-mobile-alt', 'fa-cogs', 'fa-database', 'fa-rocket', 'fa-laptop-code', 'fa-shield', 'fa-globe']} color="var(--blue)" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <nav className="svc-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <Link to="/services">Services</Link> <span>/</span> <span>{s.name}</span>
          </nav>
          <span className="eyebrow"><i className={`fas ${s.icon}`} /> {s.name}</span>
          <h1 className="display-title">{s.h1}</h1>
          {s.intro.map((para, i) => (
            <p className="section-sub" style={{ marginTop: '1rem' }} key={i}>{para}</p>
          ))}
          <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-blue btn-lg">Discuss your project <i className="fas fa-arrow-right" /></Link>
            <Link to="/products" className="btn btn-outline btn-lg">See our AI products</Link>
          </div>
        </div>
      </section>

      <section className="section ibg" style={{ paddingTop: 0 }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 className="display-title svc-h2 reveal">What we offer</h2>
          <div className="svc-offer-grid">
            {s.offerings.map((o) => (
              <div className="svc-offer reveal" key={o.title}>
                <h3>{o.title}</h3>
                <p>{o.desc}</p>
              </div>
            ))}
          </div>

          <div className="svc-two reveal">
            <div>
              <h2 className="display-title svc-h2">Technology we use</h2>
              <ul className="svc-stack">
                {s.stack.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="display-title svc-h2">See it in action</h2>
              <ul className="svc-related">
                {s.related.map((r) => (
                  <li key={r.to}><Link to={r.to}>{r.label} <i className="fas fa-arrow-right" /></Link></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section pp-faq-section ibg">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-head center reveal">
            <span className="eyebrow">FAQ</span>
            <h2 className="display-title">{s.name}: common questions</h2>
          </div>
          <div className="pp-faq reveal">
            {s.faqs.map((f, i) => (
              <div className={`pp-faq-item ${openFaq === i ? 'open' : ''}`} key={i}>
                <button className="pp-faq-q" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  {f.q} <i className="fas fa-chevron-down" />
                </button>
                <div className="pp-faq-a"><p>{f.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section ibg">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="about-cta reveal">
            <div>
              <h2 className="display-title" style={{ color: '#fff', fontSize: 'clamp(1.5rem,3vw,2.1rem)' }}>Have a project in mind?</h2>
              <p>Tell us what you want to build and we'll reply within 24 hours on business days.</p>
            </div>
            <Link to="/contact" className="btn btn-blue btn-lg">Contact us <i className="fas fa-arrow-right" /></Link>
          </div>

          <h2 className="display-title svc-h2 reveal" style={{ marginTop: 56 }}>Other services</h2>
          <div className="svc-others reveal">
            {others.map((o) => (
              <Link to={`/services/${o.slug}`} className="svc-other" key={o.slug}>
                <i className={`fas ${o.icon}`} /> <span>{o.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

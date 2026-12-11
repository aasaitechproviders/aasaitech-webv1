import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal.js'
import SEO, { ORIGIN } from '../components/SEO.jsx'
import BgIcons from '../components/BgIcons.jsx'
import { SERVICE_PAGES } from '../data/services.js'
import './SimplePage.css'
import './Services.css'

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${ORIGIN}/services` },
  ],
}

export default function ServicesIndex() {
  useReveal([])
  return (
    <div className="sp">
      <SEO
        fullTitle="AI, Web, Mobile & Cloud Development Services | Aasai Tech"
        description="Aasai Tech's services: AI and chatbot development, web and mobile apps, cloud and DevOps, system integration and technical training, from Tamil Nadu."
        path="/services"
        jsonLd={breadcrumb}
      />
      <section className="sp-hero ibg">
        <div className="sp-hero-bg" aria-hidden />
        <BgIcons icons={['fa-brain','fa-mobile-alt','fa-laptop-code','fa-cloud','fa-cogs','fa-chalkboard-teacher','fa-code','fa-server','fa-database','fa-rocket','fa-globe','fa-shield']} color="var(--blue)" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="eyebrow">Services</span>
          <h1 className="display-title">Software development services,<br /><span className="text-blue">from AI to the cloud.</span></h1>
          <p className="section-sub" style={{ marginTop: '1rem' }}>
            End-to-end technology services from AI development to mobile apps and cloud
            infrastructure. The same team that builds and runs our own AI products builds yours.
          </p>
        </div>
      </section>
      <section className="section ibg" style={{ paddingTop: 0 }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="svc-index-grid">
            {SERVICE_PAGES.map((s) => (
              <Link to={`/services/${s.slug}`} className="svc-card reveal" key={s.slug}>
                <span className="svc-card-ic"><i className={`fas ${s.icon}`} /></span>
                <h2>{s.name}</h2>
                <p>{s.seo.description}</p>
                <span className="svc-card-more">Learn more <i className="fas fa-arrow-right" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

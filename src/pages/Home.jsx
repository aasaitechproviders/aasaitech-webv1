import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import useReveal from '../hooks/useReveal.js'
import SEO from '../components/SEO.jsx'
import ProductCard from '../components/ProductCard.jsx'
import BgIcons from '../components/BgIcons.jsx'
import { COMPANY, STATS, PARTNERS, PRODUCTS, SERVICES, CLIENTS, RAG_FLOW } from '../data/content.js'
import { SERVICE_PAGES } from '../data/services.js'
import './Home.css'

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] } }),
}

export default function Home() {
  useReveal([])
  const featured = PRODUCTS.find(p => p.featured)
  const rest = PRODUCTS.filter(p => !p.featured)

  return (
    <>
      <SEO path="/" />

      {/* HERO */}
      <section className="hero ibg">
        <div className="hero-bg-img" aria-hidden />
        <BgIcons color="var(--blue)" icons={['fa-brain','fa-microchip','fa-robot','fa-code','fa-network-wired','fa-database','fa-cloud','fa-code-branch','fa-atom','fa-bolt','fa-cpu','fa-project-diagram']} />
        <div className="container hero-inner">
          <motion.div initial="hidden" animate="show" className="hero-left">
            <motion.div variants={fadeUp} custom={0} className="hero-tag">
              <span className="tag-dot" /> {COMPANY.tagline}
            </motion.div>
            <motion.h1 variants={fadeUp} custom={1} className="hero-h1">
              Build <em>smarter</em> AI products<br /><span className="text-blue">for the real world.</span>
            </motion.h1>
            <motion.p variants={fadeUp} custom={2} className="hero-sub">
              We design and deploy production-grade AI systems — virtual try-on, intelligent RAG platforms, conversational agents, and cloud-native applications — purpose-built for organizations that demand results.
            </motion.p>
            <motion.div variants={fadeUp} custom={3} className="hero-chips">
              <span className="chip nvidia"><i className="fas fa-microchip" /> NVIDIA Inception Member</span>
              <span className="chip dpiit"><i className="fas fa-award" /> DPIIT Recognized Startup</span>
            </motion.div>
            <motion.div variants={fadeUp} custom={4} className="hero-cta">
              <Link to="/products" className="btn btn-ink btn-lg">Explore Products <i className="fas fa-arrow-right" style={{fontSize:'0.8rem'}} /></Link>
              <Link to="/contact" className="btn btn-outline btn-lg">Schedule a Demo</Link>
            </motion.div>
          </motion.div>
          <motion.div className="hero-right" initial={{opacity:0,scale:0.96,y:20}} animate={{opacity:1,scale:1,y:0}} transition={{duration:0.7,delay:0.2,ease:[0.2,0.7,0.2,1]}}>
            <div className="dash-card">
              <div className="dash-head">
                <span className="dash-dot" style={{background:'#f87171'}} /><span className="dash-dot" style={{background:'#fbbf24'}} /><span className="dash-dot" style={{background:'#4ade80'}} />
                <span className="dash-url">aasaitech.in — platform overview</span>
              </div>
              <div className="dash-body">
                <div className="dash-label">Live AI Products</div>
                {PRODUCTS.map(p => (
                  <Link to={`/products/${p.slug}`} className="dash-row" key={p.slug}>
                    <span className="dash-ic" style={{background:p.soft,color:p.color}}><i className={`fas ${p.icon}`} /></span>
                    <span className="dash-info"><span className="dash-name">{p.name}</span><span className="dash-cat">{p.category}</span></span>
                    <span className="dash-live">Live</span>
                  </Link>
                ))}
                <div className="dash-stats">
                  <div><b>4+</b><span>AI Products</span></div>
                  <div><b>24/7</b><span>Availability</span></div>
                  <div><b>10+</b><span>Clients</span></div>
                </div>
              </div>
            </div>
            <div className="hero-float">NVIDIA Inception<br /><span>Verified Member</span></div>
          </motion.div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="trusted">
        <div className="container">
          <p className="trusted-label">Recognized &amp; Powered By</p>
          <div className="marquee">
            <div className="marquee-track">
              {[...PARTNERS,...PARTNERS].map((p,i) => (
                <div className="tlc" key={i}>
                  <span className="tlc-ic" style={{background:`${p.color}1a`,color:p.color}}><i className={`${p.brand?'fab':'fas'} ${p.icon}`} /></span>
                  <span><span className="tlc-name" style={{color:p.color}}>{p.name}</span><span className="tlc-sub">{p.sub}</span></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section ibg">
        <BgIcons color="var(--blue)" icons={['fa-chart-line','fa-chart-bar','fa-trophy','fa-chart-pie','fa-rocket','fa-star','fa-award','fa-fire','fa-bolt','fa-crown','fa-medal','fa-flag']} />
        <div className="container" style={{position:'relative',zIndex:1}}>
          <div className="stats-strip">
            {STATS.map((s,i) => (
              <div className="stat-cell reveal" key={i}>
                <div className="stat-num">{s.num}<sup>{s.suffix}</sup></div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="section ibg" id="products">
        <BgIcons color="var(--violet)" icons={['fa-shirt','fa-graduation-cap','fa-comments','fa-headset','fa-store','fa-mobile-alt','fa-robot','fa-wand-magic-sparkles','fa-gem','fa-palette','fa-camera','fa-satellite-dish']} />
        <div className="container" style={{position:'relative',zIndex:1}}>
          <div className="products-top reveal">
            <div>
              <span className="eyebrow">Our AI Products</span>
              <h2 className="display-title">Intelligent platforms<br /><span className="text-dim">built</span> <span className="text-blue">for scale.</span></h2>
            </div>
            <p className="section-sub">Four production-ready AI systems, each purpose-built for a distinct industry — from retail virtual try-on to education and customer support.</p>
          </div>
          {featured && <div className="featured-wrap"><ProductCard product={featured} large /></div>}
          <div className="products-grid">{rest.map(p => <ProductCard key={p.slug} product={p} />)}</div>
        </div>
      </section>

      {/* PROBLEM → SOLUTION */}
      <section className="section problem-section ibg">
        <BgIcons color="var(--orange)" icons={['fa-times-circle','fa-box-open','fa-clock','fa-frown','fa-ban','fa-exclamation-circle','fa-check-circle','fa-bolt','fa-shield-halved','fa-lightbulb','fa-rocket','fa-thumbs-up']} />
        <div className="container" style={{position:'relative',zIndex:1}}>
          <div className="section-head center reveal">
            <span className="eyebrow">Why AI Matters</span>
            <h2 className="display-title">The old way is <em>holding you back</em></h2>
            <p className="section-sub">Traditional tools create friction. Our AI products eliminate it — giving your users instant, intelligent answers at scale.</p>
          </div>
          <div className="ps-before-after reveal">
            <img src="/images/before-after-ai.webp" alt="Before and after AI transformation" loading="lazy" decoding="async" />
          </div>
          <div className="ps-grid reveal">
            <div className="ps-col ps-problem">
              <div className="ps-label problem"><i className="fas fa-times-circle" /> Without AI</div>
              {["Customers can't visualize products before buying — leading to hesitation and returns","Students search hundreds of PDF pages to find one answer","Teachers spend hours answering the same repetitive questions","Support queues pile up overnight with no response","Building AI requires months of R&D and a dedicated team"].map((t,i) => (
                <div className="ps-item" key={i}><span className="ps-x"><i className="fas fa-times" /></span>{t}</div>
              ))}
            </div>
            <div className="ps-arrow"><i className="fas fa-arrow-right" /></div>
            <div className="ps-col ps-solution">
              <div className="ps-label solution"><i className="fas fa-check-circle" /> With Aasai Tech AI</div>
              {["Shoppers try on outfits virtually and buy with confidence — fewer returns, more sales","Students get instant, accurate answers from the exact syllabus content","AI handles repetitive queries 24/7 — teachers focus on real teaching","Support Agent AI resolves queries instantly at any scale, any hour","White-label AI platform deploys in days, not months"].map((t,i) => (
                <div className="ps-item" key={i}><span className="ps-c"><i className="fas fa-check" /></span>{t}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section ibg" id="services">
        <BgIcons color="var(--blue)" icons={['fa-laptop-code','fa-server','fa-terminal','fa-cloud-upload-alt','fa-cogs','fa-sitemap','fa-code','fa-tools','fa-network-wired','fa-database','fa-shield','fa-layer-group']} />
        <div className="container services-layout" style={{position:'relative',zIndex:1}}>
          <div className="services-sticky reveal">
            <span className="eyebrow">Services</span>
            <h2 className="display-title">What we<br /><span className="text-blue">build</span><br /><span className="text-dim">for you.</span></h2>
            <p className="section-sub" style={{marginTop:'1.25rem'}}>End-to-end technology services from AI development to mobile apps and cloud infrastructure.</p>
            <Link to="/contact" className="btn btn-ink" style={{marginTop:'2rem'}}>Start a Project <i className="fas fa-arrow-right" style={{fontSize:'0.8rem'}} /></Link>
            <div className="services-img-wrap"><img src="/images/services-illustration.webp" alt="AI development team" loading="lazy" decoding="async" /></div>
          </div>
          <div className="services-list">
            {SERVICES.map(s => {
              const page = SERVICE_PAGES.find(p => p.num === s.num)
              return (
                <Link to={page ? `/services/${page.slug}` : '/services'} className="service-row reveal" key={s.num}>
                  <span className="sr-num">{s.num}</span>
                  <div className="sr-body"><div className="sr-ic"><i className={`fas ${s.icon}`} /></div><div className="sr-name">{s.name}</div><p className="sr-desc">{s.desc}</p></div>
                  <span className="sr-arrow"><i className="fas fa-arrow-up-right-from-square" /></span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* RAG FLOW */}
      <section className="section ragflow-section ibg" id="ragflow">
        <BgIcons color="var(--blue)" icons={['fa-project-diagram','fa-vector-square','fa-database','fa-brain','fa-search','fa-comment-dots','fa-cube','fa-filter','fa-sitemap','fa-atom','fa-code-branch','fa-layer-group']} />
        <div className="container" style={{position:'relative',zIndex:1}}>
          <div className="section-head center reveal">
            <span className="eyebrow">Under The Hood</span>
            <h2 className="display-title">How <em>RAG technology</em> powers our AI</h2>
            <p className="section-sub">Retrieval-Augmented Generation is the architecture behind our products. Here's how a question becomes an accurate response in milliseconds.</p>
          </div>
          <div className="rag-flow reveal">
            {RAG_FLOW.map((n,i) => (
              <div className="rag-node-wrap" key={i}>
                <div className="rag-node">
                  <div className="rag-ic"><i className={`fas ${n.icon}`} /></div>
                  <div className="rag-node-title">{n.title}</div>
                  <div className="rag-node-desc">{n.desc}</div>
                </div>
                {n.edge && <div className="rag-arrow"><div className="rag-line"><span className="rag-packet" /></div><div className="rag-edge-label">{n.edge}</div></div>}
              </div>
            ))}
          </div>
          <div className="rag-diagram-img reveal"><img src="/images/rag-diagram.webp" alt="RAG AI pipeline" loading="lazy" decoding="async" /></div>
          <div className="rag-tech reveal">
            {['Azure OpenAI Embeddings','MongoDB Atlas Vector Search','Google Gemini / GPT','AWS Lambda Serverless','Streaming SSE Output'].map(t => (
              <span className="rag-pill" key={t}><i className="fas fa-circle" /> {t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="section ibg" id="clients">
        <BgIcons color="var(--violet)" icons={['fa-handshake','fa-briefcase','fa-building','fa-award','fa-users','fa-star','fa-heart','fa-globe','fa-certificate','fa-thumbs-up','fa-crown','fa-trophy']} />
        <div className="container" style={{position:'relative',zIndex:1}}>
          <div className="section-head reveal">
            <span className="eyebrow">Client Work</span>
            <h2 className="display-title">Trusted by organizations<br /><span className="text-dim">that demand</span> <span className="text-blue">excellence.</span></h2>
          </div>
          <div className="clients-grid">
            {CLIENTS.map(c => (
              <a className="client-card reveal" href={c.url} target="_blank" rel="noreferrer" key={c.name}>
                <div className="client-thumb" style={{background:c.bg,color:c.color}}><i className={`fas ${c.icon}`} /></div>
                <div className="client-body">
                  <div className="client-cat">{c.cat}</div>
                  <h3 className="client-name">{c.name}</h3>
                  <p className="client-desc">{c.desc}</p>
                  <span className="client-link">Visit Website <i className="fas fa-external-link-alt" /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-band reveal">
            <div className="cta-content">
              <h2 className="display-title" style={{color:'#fff'}}>Let's build your <em style={{color:'var(--blue-2)'}}>AI advantage.</em></h2>
              <p>Have a project in mind or want a product demo? We'll get back to you within 24 hours.</p>
            </div>
            <Link to="/contact" className="btn btn-blue btn-lg cta-btn">Get in touch <i className="fas fa-arrow-right" style={{fontSize:'0.8rem'}} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}

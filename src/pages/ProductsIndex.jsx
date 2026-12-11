import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal.js'
import SEO from '../components/SEO.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { PRODUCTS } from '../data/content.js'
import BgIcons from '../components/BgIcons.jsx'
import './SimplePage.css'

export default function ProductsIndex() {
  useReveal([])
  const featured = PRODUCTS.find((p) => p.featured)
  const rest = PRODUCTS.filter((p) => !p.featured)
  return (
    <div className="sp">
      <SEO fullTitle="AI SaaS Products for Retail, Education & Support | Aasai Tech" path="/products" description="Explore our live AI products: BoutiqueAI virtual try-on, SmartEDU school platform, SupportGent support agents and a free AI chat. Try every demo." />

      <section className="sp-hero ibg">
        <div className="sp-hero-bg" aria-hidden />
        <BgIcons icons={['fa-shirt','fa-graduation-cap','fa-comments','fa-headset','fa-robot','fa-store','fa-brain','fa-bolt','fa-mobile-alt','fa-cloud','fa-code','fa-star']} color="var(--blue)" />
        <div className="container" style={{ position:'relative', zIndex:1 }}>
          <span className="eyebrow">Our AI Products</span>
          <h1 className="display-title">Four production AI systems,<br /><span className="text-blue">one studio.</span></h1>
          <p className="section-sub" style={{ marginTop: '1rem' }}>
            Each product is purpose-built for a distinct industry — from retail virtual
            try-on to education, free AI chat, and customer support. Click any product to
            explore it in depth.
          </p>
        </div>
      </section>

      <section className="section ibg" style={{ paddingTop: 0 }}>
        <BgIcons icons={['fa-shirt','fa-graduation-cap','fa-comments','fa-headset','fa-robot','fa-store','fa-brain','fa-bolt','fa-mobile-alt','fa-cloud','fa-code','fa-star']} color="var(--blue)" />
        <div className="container" style={{ position:'relative', zIndex:1 }}>
          {featured && <div style={{ marginBottom: 18 }}><ProductCard product={featured} large /></div>}
          <div className="sp-products-grid">
            {rest.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>
    </div>
  )
}

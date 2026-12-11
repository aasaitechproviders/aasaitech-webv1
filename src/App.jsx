import { Routes, Route } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './pages/Home.jsx'
import ProductPage from './pages/ProductPage.jsx'
import ProductsIndex from './pages/ProductsIndex.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
import ServicesIndex from './pages/ServicesIndex.jsx'
import ServicePage from './pages/ServicePage.jsx'

// The route tree, shared by the browser entry (main.jsx) and the
// prerender entry (entry-server.jsx) so both render the same markup.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<ProductsIndex />} />
        <Route path="products/:slug" element={<ProductPage />} />
        <Route path="services" element={<ServicesIndex />} />
        <Route path="services/:slug" element={<ServicePage />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

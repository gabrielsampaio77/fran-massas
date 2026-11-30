import { ArrowRight } from 'lucide-react'
import { products } from '../data/site.js'
import ProductCard from './ProductCard.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

export default function Products() {
  const featured = products.filter((p) => p.featured)

  return (
    <section id="produtos" className="bg-cream py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Nossos produtos"
          title="Delícias para todos os momentos."
          subtitle="Conheça algumas opções para deixar seu dia ainda melhor."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product, i) => (
            <Reveal key={product.id} delay={0.08 * (i % 3)}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <a href="#cardapio" className="btn-caramel group">
            Ver cardápio completo
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

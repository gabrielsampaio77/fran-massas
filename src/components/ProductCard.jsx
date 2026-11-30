import { motion } from 'framer-motion'
import { waLink, messages } from '../data/site.js'
import Photo from './ui/Photo.jsx'
import WhatsAppIcon from './ui/WhatsAppIcon.jsx'

/** Card de produto reutilizado em "Nossos Produtos" e no Cardápio. */
export default function ProductCard({ product, cta = 'Consultar produto', compact = false }) {
  const price = product.price ? product.price : 'Consulte o preço'

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift"
    >
      <div className="relative overflow-hidden">
        <Photo
          image={product.image}
          className={`${compact ? 'aspect-[4/3]' : 'aspect-[5/4]'} transition-transform duration-700 group-hover:scale-[1.04]`}
        />
        {product.badge && (
          <span className="absolute right-3 top-3 rounded-full bg-butter px-3 py-1 text-xs font-medium text-cocoa">
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-2xl font-semibold text-cocoa">{product.name}</h3>
          <span className={`mt-1.5 shrink-0 whitespace-nowrap text-sm font-medium ${product.price ? 'text-caramel-dark' : 'text-cocoa/55'}`}>
            {price}
          </span>
        </div>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-cocoa/70">{product.description}</p>
        <a
          href={waLink(messages.product(product.name, product.price))}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost mt-5 w-full sm:w-auto sm:self-start"
          aria-label={`${cta}: ${product.name} pelo WhatsApp`}
        >
          <WhatsAppIcon size={17} /> {cta}
        </a>
      </div>
    </motion.article>
  )
}

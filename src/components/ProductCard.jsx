import { motion } from 'framer-motion'
import { priceLabel } from '../data/site.js'
import AddToCart from './AddToCart.jsx'
import Photo from './ui/Photo.jsx'

/** Card de produto com foto, usado em "Nossos Produtos". */
export default function ProductCard({ product }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift"
    >
      <div className="relative overflow-hidden">
        <Photo image={product.image} className="aspect-[5/4] transition-transform duration-700 group-hover:scale-[1.04]" />
        {product.badge && (
          <span className="absolute right-3 top-3 rounded-full bg-butter px-3 py-1 text-xs font-medium text-cocoa">{product.badge}</span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-[1.4rem] font-semibold leading-snug text-cocoa">{product.name}</h3>
        {product.description && <p className="mt-2 flex-1 text-[15px] leading-relaxed text-cocoa/70">{product.description}</p>}
        <div className="mt-5 flex items-center justify-between gap-4">
          <span className="whitespace-nowrap text-lg font-bold text-caramel-dark">{priceLabel(product)}</span>
          <AddToCart product={product} className="w-[150px]" />
        </div>
      </div>
    </motion.article>
  )
}

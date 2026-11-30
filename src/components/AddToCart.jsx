import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag } from 'lucide-react'
import { useCart } from '../cart/CartContext.jsx'
import { qtyLabel } from '../data/site.js'

const fade = { initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.95 }, transition: { duration: 0.15 } }

/** Botão "Adicionar" que vira um seletor de quantidade quando o item já está no carrinho. */
export default function AddToCart({ product, compact = false, className = '' }) {
  const { qty, add, remove } = useCart()
  const n = qty[product.id] ?? 0
  const h = compact ? 'h-11' : 'h-12'

  return (
    <div className={className}>
      <AnimatePresence mode="wait" initial={false}>
        {n === 0 ? (
          <motion.button
            key="add"
            type="button"
            onClick={() => add(product.id)}
            {...fade}
            aria-label={`Adicionar ${product.name} ao carrinho`}
            className={`btn-primary ${h} !min-h-0 w-full ${compact ? '!px-4' : ''}`}
          >
            {compact ? <Plus size={18} /> : <ShoppingBag size={18} />}
            <span className={compact ? 'sr-only sm:not-sr-only' : ''}>Adicionar</span>
          </motion.button>
        ) : (
          <motion.div key="qty" {...fade} className={`flex ${h} items-center justify-between gap-1 rounded-full bg-butter p-1 shadow-soft`}>
            <button
              type="button"
              onClick={() => remove(product.id)}
              aria-label={`Diminuir ${product.name}`}
              className="grid aspect-square h-full place-items-center rounded-full bg-white/70 text-cocoa transition hover:bg-white"
            >
              <Minus size={16} />
            </button>
            <span className="min-w-[3rem] whitespace-nowrap px-1 text-center text-[15px] font-bold text-cocoa" aria-live="polite">
              {qtyLabel(product, n)}
            </span>
            <button
              type="button"
              onClick={() => add(product.id)}
              aria-label={`Aumentar ${product.name}`}
              className="grid aspect-square h-full place-items-center rounded-full bg-white/70 text-cocoa transition hover:bg-white"
            >
              <Plus size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

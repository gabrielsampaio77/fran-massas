import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ShoppingBag } from 'lucide-react'
import { useCart } from '../cart/CartContext.jsx'
import { formatBRL, waLink, messages } from '../data/site.js'
import WhatsAppIcon from './ui/WhatsAppIcon.jsx'

/**
 * Rodapé flutuante:
 *  - com itens no carrinho → barra "Ver pedido" com total;
 *  - carrinho vazio → botão redondo do WhatsApp (depois de rolar um pouco).
 * Também mostra o aviso "adicionado ao carrinho".
 */
export default function WhatsAppFloat() {
  const { count, total, setOpen, toast, open } = useCart()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 480)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const spring = { type: 'spring', stiffness: 320, damping: 28 }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex flex-col items-center gap-2 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:items-end sm:px-7 sm:pb-7">
      <AnimatePresence>
        {toast && !open && (
          <motion.p
            key={toast.key}
            role="status"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="flex items-center gap-2 rounded-full bg-cocoa px-4 py-2 text-sm font-medium text-white shadow-lift"
          >
            <Check size={16} className="text-butter" /> {toast.name} no carrinho
          </motion.p>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {count > 0 ? (
          <motion.button
            key="bar"
            type="button"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={spring}
            className="pointer-events-auto flex h-14 w-full max-w-md items-center justify-between gap-3 rounded-full bg-caramel-dark pl-5 pr-2 text-white shadow-lift sm:w-auto sm:min-w-[340px]"
          >
            <span className="flex items-center gap-2.5 font-medium">
              <ShoppingBag size={20} />
              Ver pedido · {count} {count === 1 ? 'item' : 'itens'}
            </span>
            <span className="rounded-full bg-butter px-4 py-2 font-bold text-cocoa">{formatBRL(total)}</span>
          </motion.button>
        ) : (
          scrolled && (
            <motion.a
              key="wa"
              href={waLink(messages.general)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar com a Fran Massas pelo WhatsApp"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={spring}
              className="pointer-events-auto grid h-[60px] w-[60px] place-items-center self-end rounded-full bg-[#25D366] text-white shadow-lift"
            >
              <WhatsAppIcon size={30} />
            </motion.a>
          )
        )}
      </AnimatePresence>
    </div>
  )
}

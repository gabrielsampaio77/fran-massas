import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { categories, products, waLink, messages } from '../data/site.js'
import Photo from './ui/Photo.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import WhatsAppIcon from './ui/WhatsAppIcon.jsx'

function MenuItem({ product }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
      className="flex items-center gap-4 rounded-2xl border border-cream bg-white p-3 pr-4 transition-shadow hover:shadow-soft sm:gap-5"
    >
      <Photo image={{ ...product.image, illustrative: false }} className="h-20 w-20 shrink-0 rounded-xl sm:h-24 sm:w-24" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <h3 className="font-serif text-xl font-semibold text-cocoa">{product.name}</h3>
          <span className={`whitespace-nowrap text-sm font-medium ${product.price ? 'text-caramel-dark' : 'text-cocoa/55'}`}>
            {product.price ?? 'Consulte o preço'}
          </span>
        </div>
        <p className="mt-1 text-[15px] leading-snug text-cocoa/70">{product.description}</p>
      </div>
      <a
        href={waLink(messages.product(product.name, product.price))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Pedir ${product.name} pelo WhatsApp`}
        className="btn-primary !min-h-[44px] shrink-0 !px-4 sm:!px-5"
      >
        <WhatsAppIcon size={17} /> <span className="hidden sm:inline">Pedir</span>
      </a>
    </motion.li>
  )
}

export default function MenuSection() {
  const [active, setActive] = useState('todos')

  const counts = useMemo(() => {
    const c = { todos: products.length }
    products.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1))
    return c
  }, [])

  const list = active === 'todos' ? products : products.filter((p) => p.category === active)
  const activeLabel = categories.find((c) => c.id === active)?.label ?? ''

  return (
    <section id="cardapio" className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          center
          eyebrow="Cardápio"
          title="Escolha algo gostoso para hoje."
          subtitle="Toque em “Pedir” e a mensagem já vai pronta para o nosso WhatsApp."
        />

        <div role="group" aria-label="Filtrar cardápio por categoria" className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {categories.map((cat) => {
            const isActive = cat.id === active
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(cat.id)}
                className={`relative inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-5 text-[15px] font-medium transition-colors ${
                  isActive ? 'text-cocoa' : 'bg-cream text-cocoa/70 hover:text-cocoa'
                }`}
              >
                {isActive && (
                  <motion.span layoutId="menu-pill" className="absolute inset-0 rounded-full bg-butter" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{cat.label}</span>
                <span className="relative text-xs text-cocoa/50">{counts[cat.id] ?? 0}</span>
              </button>
            )
          })}
        </div>

        <div className="mx-auto mt-8 max-w-5xl">
          {list.length > 0 ? (
            <ul className="grid gap-3 lg:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {list.map((p) => (
                  <MenuItem key={p.id} product={p} />
                ))}
              </AnimatePresence>
            </ul>
          ) : (
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-3xl bg-cream px-6 py-12 text-center"
            >
              <MessageCircle className="mx-auto text-caramel" size={30} />
              <p className="mt-4 font-serif text-2xl font-semibold text-cocoa">{activeLabel}: consulte as opções do dia</p>
              <p className="mx-auto mt-2 max-w-sm text-[15px] text-cocoa/70">
                Estamos atualizando esta categoria. Chame no WhatsApp para saber o que temos hoje.
              </p>
              <a
                href={waLink(`Olá! Vi o cardápio da Fran Massas pelo site e gostaria de saber as opções de ${activeLabel.toLowerCase()} de hoje.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-caramel mt-6"
              >
                <WhatsAppIcon size={18} /> Perguntar pelo WhatsApp
              </a>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}

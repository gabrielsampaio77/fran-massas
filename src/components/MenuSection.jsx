import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Info, Search, X } from 'lucide-react'
import { categories, priceLabel, products } from '../data/site.js'
import AddToCart from './AddToCart.jsx'
import Photo from './ui/Photo.jsx'
import CategoryIcon, { CategoryTile } from './ui/CategoryIcon.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const normalize = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

function MenuItem({ product }) {
  return (
    <li className="flex items-center gap-3 rounded-2xl border border-[#F3E7D3] bg-white p-3 transition-shadow hover:shadow-soft sm:gap-4">
      {product.image ? (
        <Photo image={{ ...product.image, illustrative: false }} className="h-16 w-16 shrink-0 rounded-xl sm:h-[4.5rem] sm:w-[4.5rem]" />
      ) : (
        <CategoryTile category={product.category} className="h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]" />
      )}
      <div className="min-w-0 flex-1">
        <h4 className="font-sans text-[15.5px] font-bold leading-snug text-cocoa">{product.name}</h4>
        {product.description && <p className="mt-0.5 text-[13.5px] leading-snug text-cocoa/65">{product.description}</p>}
        <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
          <span className="whitespace-nowrap text-[15px] font-bold text-caramel-dark">{priceLabel(product)}</span>
          {product.image?.illustrative && (
            <span className="text-[11.5px] text-cocoa/45">{product.image.illustrative === 'ilustração' ? 'ilustração' : 'foto ilustrativa'}</span>
          )}
        </p>
      </div>
      <AddToCart product={product} compact className="w-[118px] shrink-0 sm:w-[132px]" />
    </li>
  )
}

export default function MenuSection() {
  const [active, setActive] = useState('todos')
  const [query, setQuery] = useState('')

  const groups = useMemo(() => {
    const q = normalize(query.trim())
    return categories
      .filter((c) => active === 'todos' || c.id === active)
      .map((c) => ({
        ...c,
        items: products.filter(
          (p) => p.category === c.id && (!q || normalize(`${p.name} ${p.description ?? ''}`).includes(q)),
        ),
      }))
      .filter((g) => g.items.length > 0)
  }, [active, query])

  const chips = [{ id: 'todos', label: 'Tudo' }, ...categories]

  return (
    <section id="cardapio" className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          center
          eyebrow="Cardápio"
          title="Escolha algo gostoso para hoje."
          subtitle="Adicione os produtos ao carrinho e envie o pedido completo pelo WhatsApp."
        />

        {/* Busca + categorias (ficam fixas no topo enquanto rola o cardápio) */}
        <div className="sticky top-[76px] z-30 -mx-5 mt-10 bg-white/95 px-5 pb-3 pt-3 backdrop-blur sm:mx-0 sm:px-0">
          <label className="relative mx-auto block max-w-xl">
            <span className="sr-only">Buscar no cardápio</span>
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-caramel" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar: cuca, tapioca, pastel…"
              className="h-12 w-full rounded-full border border-caramel/25 bg-cream pl-11 pr-11 text-base text-cocoa placeholder:text-cocoa/45 focus:border-caramel focus:outline-none"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Limpar busca" className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-cocoa/60 hover:bg-white">
                <X size={16} />
              </button>
            )}
          </label>

          <div role="group" aria-label="Filtrar cardápio por categoria" className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-wrap lg:justify-center">
            {chips.map((cat) => {
              const isActive = cat.id === active
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(cat.id)}
                  className={`relative inline-flex min-h-[40px] shrink-0 items-center rounded-full px-4 text-[14px] font-medium transition-colors ${
                    isActive ? 'text-cocoa' : 'bg-cream text-cocoa/70 hover:text-cocoa'
                  }`}
                >
                  {isActive && (
                    <motion.span layoutId="menu-pill" className="absolute inset-0 rounded-full bg-butter" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{cat.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-5xl space-y-12">
          {groups.map((g) => (
            <div key={g.id}>
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-caramel/20 pb-3">
                <h3 className="flex items-center gap-3 font-serif text-2xl font-semibold text-cocoa sm:text-[1.7rem]">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-butter text-caramel-dark">
                    <CategoryIcon category={g.id} size={20} />
                  </span>
                  {g.label}
                </h3>
                <span className="text-sm text-cocoa/50">
                  {g.items.length} {g.items.length === 1 ? 'opção' : 'opções'}
                </span>
              </div>
              {g.note && (
                <p className="mb-4 flex gap-2 rounded-2xl bg-butter-soft/60 px-4 py-3 text-[14px] text-cocoa/80">
                  <Info size={17} className="mt-0.5 shrink-0 text-caramel-dark" /> {g.note}
                </p>
              )}
              <ul className="grid gap-3 lg:grid-cols-2">
                {g.items.map((p) => (
                  <MenuItem key={p.id} product={p} />
                ))}
              </ul>
            </div>
          ))}

          {groups.length === 0 && (
            <div className="rounded-3xl bg-cream px-6 py-12 text-center">
              <p className="font-serif text-2xl font-semibold text-cocoa">Nada encontrado para “{query}”.</p>
              <p className="mt-2 text-[15px] text-cocoa/70">Tente outra palavra ou veja o cardápio completo.</p>
              <button type="button" onClick={() => { setQuery(''); setActive('todos') }} className="btn-ghost mt-5">
                Ver tudo
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

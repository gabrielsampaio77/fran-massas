import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Minus, Plus, ShoppingBag, Store, Trash2, Truck, X } from 'lucide-react'
import { useCart } from '../cart/CartContext.jsx'
import { business, formatBRL, priceLabel, qtyLabel, waLink } from '../data/site.js'
import WhatsAppIcon from './ui/WhatsAppIcon.jsx'

const FORM_KEY = 'fran-massas-dados-pedido'
const loadForm = () => {
  try {
    return { name: '', mode: 'entrega', address: '', notes: '', ...JSON.parse(localStorage.getItem(FORM_KEY) || '{}') }
  } catch {
    return { name: '', mode: 'entrega', address: '', notes: '' }
  }
}

/** Monta a mensagem do pedido que vai para o WhatsApp. */
export function buildOrderMessage(items, total, form) {
  const lines = items.map(({ product, quantity, subtotal }) => {
    const q = product.unit === 'un' ? `${quantity}x` : qtyLabel(product, quantity)
    return `• ${q} ${product.name} — ${formatBRL(subtotal)}`
  })
  const parts = [
    'Olá! Quero fazer um pedido pelo site da Fran Massas:',
    '',
    ...lines,
    '',
    `*Total dos produtos: ${formatBRL(total)}*`,
  ]
  if (items.some((i) => i.product.unit === 'kg')) parts.push('(itens por kg: o valor final depende da pesagem)')
  parts.push('')
  if (form.name.trim()) parts.push(`Nome: ${form.name.trim()}`)
  if (form.mode === 'entrega') {
    parts.push(`Entrega: ${form.address.trim() || '(vou informar o endereço)'}`)
    parts.push(`Taxa de entrega (terceirizada): ${business.delivery.label}, conforme o local`)
  } else {
    parts.push('Retirada no local')
  }
  if (form.notes.trim()) parts.push(`Observações: ${form.notes.trim()}`)
  return parts.join('\n')
}

function Line({ item }) {
  const { add, remove, drop } = useCart()
  const { product, quantity, subtotal } = item
  return (
    <li className="flex gap-3 border-b border-cream py-4">
      <div className="min-w-0 flex-1">
        <p className="font-bold leading-snug text-cocoa">{product.name}</p>
        <p className="mt-0.5 text-[13px] text-cocoa/60">{priceLabel(product)}</p>
        <div className="mt-2 flex items-center gap-2">
          <div className="flex h-10 items-center rounded-full bg-cream p-1">
            <button type="button" onClick={() => remove(product.id)} aria-label={`Diminuir ${product.name}`} className="grid h-8 w-8 place-items-center rounded-full bg-white text-cocoa">
              <Minus size={15} />
            </button>
            <span className="min-w-[3.2rem] whitespace-nowrap px-1 text-center text-sm font-bold text-cocoa">{qtyLabel(product, quantity)}</span>
            <button type="button" onClick={() => add(product.id)} aria-label={`Aumentar ${product.name}`} className="grid h-8 w-8 place-items-center rounded-full bg-white text-cocoa">
              <Plus size={15} />
            </button>
          </div>
          <button type="button" onClick={() => drop(product.id)} aria-label={`Remover ${product.name}`} className="grid h-10 w-10 place-items-center rounded-full text-cocoa/50 transition hover:bg-cream hover:text-cocoa">
            <Trash2 size={17} />
          </button>
        </div>
      </div>
      <p className="whitespace-nowrap pt-0.5 font-bold text-cocoa">{formatBRL(subtotal)}</p>
    </li>
  )
}

export default function CartDrawer() {
  const { items, total, hasWeight, open, setOpen, clear } = useCart()
  const [form, setForm] = useState(loadForm)
  const [sent, setSent] = useState(false)
  const panel = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(FORM_KEY, JSON.stringify(form))
    } catch {
      /* sem armazenamento */
    }
  }, [form])

  useEffect(() => {
    if (!open) return
    setSent(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    panel.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, setOpen])

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const href = waLink(buildOrderMessage(items, total, form))

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-cocoa/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            ref={panel}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Seu pedido"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-lift outline-none"
          >
            <header className="flex items-center justify-between border-b border-cream px-5 py-4">
              <h2 className="font-serif text-2xl font-semibold text-cocoa">Seu pedido</h2>
              <button type="button" onClick={() => setOpen(false)} aria-label="Fechar carrinho" className="grid h-11 w-11 place-items-center rounded-full bg-cream text-cocoa">
                <X size={20} />
              </button>
            </header>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-butter-soft text-caramel-dark">
                  <ShoppingBag size={28} />
                </span>
                <p className="mt-5 font-serif text-2xl font-semibold text-cocoa">Seu carrinho está vazio</p>
                <p className="mt-2 text-[15px] text-cocoa/70">Escolha seus produtos no cardápio e eles aparecem aqui.</p>
                <a href="#cardapio" onClick={() => setOpen(false)} className="btn-caramel mt-6">
                  Ver cardápio
                </a>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5">
                  <ul>
                    {items.map((item) => (
                      <Line key={item.product.id} item={item} />
                    ))}
                  </ul>
                  <button type="button" onClick={clear} className="mt-3 text-sm font-medium text-cocoa/55 underline-offset-4 hover:text-cocoa hover:underline">
                    Esvaziar carrinho
                  </button>

                  <div className="mt-6 space-y-4 pb-6">
                    <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Entrega ou retirada">
                      {[
                        { id: 'entrega', label: 'Entrega', Icon: Truck },
                        { id: 'retirada', label: 'Retirar no local', Icon: Store },
                      ].map(({ id, label, Icon }) => (
                        <button
                          key={id}
                          type="button"
                          role="radio"
                          aria-checked={form.mode === id}
                          onClick={() => setForm((f) => ({ ...f, mode: id }))}
                          className={`flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border text-[15px] font-medium transition ${
                            form.mode === id ? 'border-caramel bg-butter-soft text-cocoa' : 'border-caramel/20 text-cocoa/70 hover:border-caramel/50'
                          }`}
                        >
                          <Icon size={18} /> {label}
                        </button>
                      ))}
                    </div>

                    <label className="block">
                      <span className="text-sm font-medium text-cocoa">Seu nome</span>
                      <input value={form.name} onChange={set('name')} autoComplete="name" className="mt-1 h-12 w-full rounded-xl border border-caramel/25 bg-cream px-4 text-base text-cocoa focus:border-caramel focus:outline-none" />
                    </label>

                    {form.mode === 'entrega' ? (
                      <label className="block">
                        <span className="text-sm font-medium text-cocoa">Endereço de entrega</span>
                        <textarea value={form.address} onChange={set('address')} rows={2} autoComplete="street-address" placeholder="Rua, número, bairro e ponto de referência" className="mt-1 w-full rounded-xl border border-caramel/25 bg-cream px-4 py-3 text-base text-cocoa placeholder:text-cocoa/40 focus:border-caramel focus:outline-none" />
                        <span className="mt-1 block text-[13px] text-cocoa/55">{business.delivery.note} O valor exato é confirmado pelo WhatsApp.</span>
                      </label>
                    ) : (
                      <p className="rounded-xl bg-cream px-4 py-3 text-[14px] text-cocoa/75">
                        Retirada na {business.street}, {business.number} – {business.district}.
                      </p>
                    )}

                    <label className="block">
                      <span className="text-sm font-medium text-cocoa">Observações</span>
                      <textarea value={form.notes} onChange={set('notes')} rows={2} placeholder="Sabor do suco, recheio da cuca ou do sonho, horário…" className="mt-1 w-full rounded-xl border border-caramel/25 bg-cream px-4 py-3 text-base text-cocoa placeholder:text-cocoa/40 focus:border-caramel focus:outline-none" />
                    </label>
                  </div>
                </div>

                <footer className="border-t border-cream bg-white px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[15px] text-cocoa/70">Total dos produtos</span>
                    <span className="font-serif text-3xl font-semibold text-cocoa">{formatBRL(total)}</span>
                  </div>
                  {form.mode === 'entrega' && (
                    <div className="mt-1.5 flex items-baseline justify-between text-[14px] text-cocoa/70">
                      <span>Entrega terceirizada</span>
                      <span className="whitespace-nowrap font-medium">+ {business.delivery.label}</span>
                    </div>
                  )}
                  {form.mode === 'entrega' && <p className="mt-0.5 text-[12.5px] text-cocoa/55">A taxa depende do local e é confirmada pelo WhatsApp.</p>}
                  {hasWeight && <p className="mt-1 text-[13px] text-cocoa/55">Itens por kg: o valor final depende da pesagem.</p>}
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setSent(true)}
                    className="btn mt-4 w-full !min-h-[56px] bg-[#1FAF54] text-base text-white shadow-soft hover:bg-[#1a9a4a]"
                  >
                    {sent ? <Check size={20} /> : <WhatsAppIcon size={20} />}
                    {sent ? 'Abrimos o WhatsApp para você' : 'Enviar pedido pelo WhatsApp'}
                  </a>
                  <p className="mt-2 text-center text-[12.5px] text-cocoa/55">
                    O pedido é confirmado pela Fran Massas no WhatsApp {business.phoneDisplay}.
                  </p>
                </footer>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

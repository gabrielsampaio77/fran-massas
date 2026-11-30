import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { lineTotal, products, units } from '../data/site.js'

// ------------------------------------------------------------
//  CARRINHO
//  Guarda { id: quantidade } no navegador do cliente (localStorage),
//  então o carrinho continua lá se a pessoa fechar e voltar.
// ------------------------------------------------------------

const STORAGE_KEY = 'fran-massas-carrinho-v2'
const byId = Object.fromEntries(products.map((p) => [p.id, p]))
const CartContext = createContext(null)

const load = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    // descarta produtos que não existem mais no cardápio
    return Object.fromEntries(Object.entries(raw).filter(([id, q]) => byId[id] && q > 0))
  } catch {
    return {}
  }
}

export function CartProvider({ children }) {
  const [qty, setQty] = useState(load)
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(qty))
    } catch {
      /* navegador sem armazenamento: o carrinho funciona só nesta visita */
    }
  }, [qty])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2200)
    return () => clearTimeout(t)
  }, [toast])

  /** Soma um "passo" (1 un., 0,5 kg ou 25 un.). Na primeira vez usa o mínimo. */
  const add = useCallback((id) => {
    const p = byId[id]
    if (!p) return
    const { step, min } = units[p.unit]
    setQty((q) => ({ ...q, [id]: q[id] ? Math.min(q[id] + step, step * 400) : min }))
    setToast({ key: Date.now(), name: p.name })
  }, [])

  /** Tira um "passo"; abaixo do mínimo, remove o item. */
  const remove = useCallback((id) => {
    const p = byId[id]
    if (!p) return
    const { step, min } = units[p.unit]
    setQty((q) => {
      const next = { ...q }
      const v = (next[id] ?? 0) - step
      if (v < min) delete next[id]
      else next[id] = v
      return next
    })
  }, [])

  const drop = useCallback((id) => setQty((q) => {
    const next = { ...q }
    delete next[id]
    return next
  }), [])

  const clear = useCallback(() => setQty({}), [])

  const value = useMemo(() => {
    const items = products
      .filter((p) => qty[p.id])
      .map((p) => ({ product: p, quantity: qty[p.id], subtotal: lineTotal(p, qty[p.id]) }))
    const count = items.length
    const total = items.reduce((s, i) => s + i.subtotal, 0)
    const hasWeight = items.some((i) => i.product.unit === 'kg')
    return { items, count, total, hasWeight, qty, add, remove, drop, clear, open, setOpen, toast }
  }, [qty, add, remove, drop, clear, open, toast])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart precisa estar dentro de <CartProvider>')
  return ctx
}

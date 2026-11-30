import { CakeSlice, Citrus, Coffee, Croissant, CupSoda, Donut, Drumstick, PartyPopper, Pizza, Plus, Sandwich, Soup, Wheat } from 'lucide-react'

// Ícone desenhado para tapioca (o Lucide não tem um).
function Tapioca({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 13c0 3.9 4 6 9 6s9-2.1 9-6" />
      <path d="M3 13c2-3.2 5.5-5 9-5s7 1.8 9 5" />
      <path d="M7.5 13.5h.01M11 14.5h.01M14.5 13.5h.01M17 14.2h.01" />
    </svg>
  )
}

const icons = {
  paes: Wheat,
  recheados: Pizza,
  doces: Donut,
  bolos: CakeSlice,
  salgados: Drumstick,
  pasteis: Croissant,
  sanduiches: Sandwich,
  tapiocas: Tapioca,
  cuscuz: Soup,
  adicionais: Plus,
  cafeteria: Coffee,
  sucos: Citrus,
  bebidas: CupSoda,
  festa: PartyPopper,
}

/** Ícone da categoria — usado nos itens do cardápio que ainda não têm foto. */
export default function CategoryIcon({ category, size = 24, className = '' }) {
  const Icon = icons[category] ?? Wheat
  return <Icon size={size} strokeWidth={1.75} className={className} />
}

/** Quadradinho com o ícone, no mesmo tamanho da miniatura de foto. */
export function CategoryTile({ category, className = '' }) {
  return (
    <div aria-hidden="true" className={`grid shrink-0 place-items-center rounded-xl bg-gradient-to-br from-butter-soft to-[#FBE3AE] text-caramel-dark ${className}`}>
      <CategoryIcon category={category} size={28} />
    </div>
  )
}

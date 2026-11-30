import { ShoppingBag, Truck } from 'lucide-react'
import { business, images, waLink, messages } from '../data/site.js'
import Photo from './ui/Photo.jsx'
import Reveal from './ui/Reveal.jsx'
import WhatsAppIcon from './ui/WhatsAppIcon.jsx'

export default function OrderCTA() {
  return (
    <section id="pedidos" className="relative overflow-hidden bg-butter py-20 sm:py-24">
      <div aria-hidden="true" className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-butter-soft/70" />
      <div aria-hidden="true" className="absolute -bottom-28 left-1/3 h-72 w-72 rounded-full border-[18px] border-caramel/15" />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <h2 className="font-serif text-4xl font-semibold leading-tight text-cocoa sm:text-5xl">
            Bateu aquela vontade de algo gostoso?
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-cocoa/80">
            Monte seu pedido no cardápio do site e envie tudo de uma vez pelo WhatsApp da Fran Massas.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#cardapio" className="btn-caramel !min-h-[56px] !px-8 text-base">
              <ShoppingBag size={20} /> Montar meu pedido
            </a>
            <a href={waLink(messages.general)} target="_blank" rel="noopener noreferrer" className="btn-ghost !min-h-[56px]">
              <WhatsAppIcon size={20} /> {business.phoneDisplay}
            </a>
          </div>
          {business.services.includes('Entrega') && (
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-2 text-sm font-medium text-cocoa">
              <Truck size={17} className="text-caramel-dark" /> Entrega terceirizada: de {business.delivery.label}, conforme o local
            </p>
          )}
        </Reveal>

        <Reveal delay={0.15} className="relative mx-auto w-full max-w-md">
          <Photo image={images.order} className="aspect-square rotate-2 rounded-[2rem] border-8 border-white shadow-lift" />
        </Reveal>
      </div>
    </section>
  )
}

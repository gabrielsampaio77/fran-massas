import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { business, images, products, waLink, messages } from '../data/site.js'
import Photo from './ui/Photo.jsx'
import Stars from './ui/Stars.jsx'
import WhatsAppIcon from './ui/WhatsAppIcon.jsx'

const ease = [0.22, 1, 0.36, 1]
const item = (delay) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
})

export default function Hero() {
  const pictured = products.find((p) => p.id === 'pao-doce-doce-de-leite')
  return (
    <section id="inicio" className="relative overflow-hidden bg-cream pt-[76px]">
      {/* textura delicada de fundo */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-butter-soft/60 blur-3xl" />

      <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
        <div>
          <motion.p {...item(0.05)} className="eyebrow mb-5 tracking-[0.18em]">
            FRAN MASSAS • JI-PARANÁ
          </motion.p>
          <motion.h1
            {...item(0.15)}
            className="font-serif text-[2.6rem] font-semibold leading-[1.06] text-cocoa sm:text-5xl lg:text-[3.6rem]"
          >
            Seu dia fica mais <em className="font-medium text-caramel-dark">gostoso</em> por aqui.
          </motion.h1>
          <motion.p {...item(0.25)} className="mt-6 max-w-lg text-lg leading-relaxed text-cocoa/75">
            Pães, cafés e delícias para começar bem o dia ou aproveitar aquela pausa especial.
          </motion.p>

          <motion.div {...item(0.35)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#produtos" className="btn-caramel group">
              Conhecer nossos produtos
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href={waLink(messages.general)} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <WhatsAppIcon size={18} /> Pedir pelo WhatsApp
            </a>
          </motion.div>

          <motion.a
            {...item(0.45)}
            href="#avaliacoes"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-4 py-2.5 shadow-soft"
          >
            <Stars size={15} />
            <span className="text-sm font-medium text-cocoa">
              {business.rating.value} no Google • {business.rating.count} avaliações
            </span>
          </motion.a>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          {/* forma orgânica em amarelo manteiga */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 500 500"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease }}
            className="absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] sm:-inset-10 sm:h-[calc(100%+5rem)] sm:w-[calc(100%+5rem)]"
          >
            <path
              fill="#F6D77A"
              d="M421 99c44 52 60 133 35 199s-91 117-163 136-149 6-197-45S35 245 52 179 132 61 199 39s178 8 222 60Z"
            />
          </motion.svg>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="relative"
          >
            <Photo
              image={images.hero}
              priority
              sizes="(min-width: 1024px) 520px, 90vw"
              className="aspect-[4/5] rounded-[2rem] shadow-lift"
            />

            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.7, ease }}
              className="absolute -left-3 bottom-10 max-w-[230px] rounded-2xl bg-white px-4 py-3 shadow-lift sm:-left-8"
            >
              <p className="text-xs text-cocoa/60">Na foto</p>
              <p className="font-serif text-lg font-semibold leading-tight text-cocoa">{pictured?.name}</p>
              {pictured?.price && <p className="mt-0.5 text-sm font-medium text-caramel-dark">{pictured.price}</p>}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

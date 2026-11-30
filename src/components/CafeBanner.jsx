import { motion } from 'framer-motion'
import { ArrowRight, Plus } from 'lucide-react'
import { images, priceLabel, products } from '../data/site.js'
import { useCart } from '../cart/CartContext.jsx'
import Photo from './ui/Photo.jsx'
import Reveal from './ui/Reveal.jsx'

const ease = [0.22, 1, 0.36, 1]
const byId = (id) => products.find((p) => p.id === id)

/** Mini card flutuante com foto, nome e botão de adicionar. */
function FloatingCard({ product, className, delay, floatDelay = 0 }) {
  const { add } = useCart()
  if (!product) return null
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 40, scale: 0.85 }, show: { opacity: 1, y: 0, scale: 1 } }}
      transition={{ duration: 0.7, delay, ease }}
      className={`absolute z-10 ${className}`}
    >
      {/* flutuação suave contínua */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: floatDelay }}
      >
        <motion.div
          whileHover={{ y: -6, rotate: -1.5, scale: 1.04 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
          className="group/card flex w-[200px] items-center gap-3 rounded-2xl bg-white p-2.5 pr-3 shadow-lift sm:w-[220px]"
        >
          <Photo image={product.image} className="h-14 w-14 shrink-0 rounded-xl transition-transform duration-500 group-hover/card:scale-110" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-bold leading-tight text-cocoa">{product.name}</p>
            <p className="mt-0.5 text-[13px] font-semibold text-caramel-dark">{priceLabel(product)}</p>
          </div>
          <button
            type="button"
            onClick={() => add(product.id)}
            aria-label={`Adicionar ${product.name} ao carrinho`}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-butter text-cocoa transition hover:scale-110 hover:bg-caramel-dark hover:text-white"
          >
            <Plus size={17} />
          </button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default function CafeBanner() {
  const cafe = byId('cafe-gelado')
  const sonho = byId('sonho')
  const cuca = byId('cuca-g')

  return (
    <section className="bg-white pb-20 sm:pb-28">
      <div className="container-page">
        <div className="grid overflow-hidden rounded-[2rem] bg-butter-soft lg:grid-cols-2">
          {/* Lado da imagem */}
          {/* O container (sem recorte) é quem detecta a entrada na tela;
              os filhos animam por "variants" — assim a foto recortada não bloqueia o gatilho. */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="group relative min-h-[420px] overflow-hidden sm:min-h-[480px]"
          >
            {/* revelação da foto: abre da esquerda para a direita e "assenta" o zoom */}
            <motion.div
              variants={{ hidden: { clipPath: 'inset(0 100% 0 0)' }, show: { clipPath: 'inset(0 0% 0 0)' } }}
              transition={{ duration: 1.1, ease }}
              className="absolute inset-0"
            >
              <motion.div
                variants={{ hidden: { scale: 1.18 }, show: { scale: 1 } }}
                transition={{ duration: 1.6, ease }}
                className="absolute inset-0"
              >
                <Photo
                  image={images.cafe}
                  priority
                  className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                />
              </motion.div>
              {/* leve degradê para dar leitura aos cards */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa/35 via-transparent to-transparent transition-opacity duration-500 group-hover:opacity-60" />
            </motion.div>

            {/* selo do café gelado */}
            {cafe && (
              <motion.div
                variants={{ hidden: { opacity: 0, scale: 0.6, rotate: -12 }, show: { opacity: 1, scale: 1, rotate: -6 } }}
                transition={{ duration: 0.6, delay: 0.9, type: 'spring', stiffness: 220, damping: 14 }}
                whileHover={{ rotate: 0, scale: 1.08 }}
                className="absolute left-5 top-5 z-10 grid h-24 w-24 cursor-default place-items-center rounded-full bg-caramel-dark text-center text-white shadow-lift sm:left-7 sm:top-7 sm:h-28 sm:w-28"
              >
                <span className="px-2 leading-tight">
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-butter-soft">Café gelado</span>
                  <span className="mt-0.5 block font-serif text-xl font-semibold sm:text-2xl">{priceLabel(cafe)}</span>
                </span>
              </motion.div>
            )}

            <FloatingCard product={sonho} delay={1.05} className="bottom-24 right-4 sm:bottom-28 sm:right-6" />
            <FloatingCard product={cuca} delay={1.2} floatDelay={1.2} className="bottom-5 left-4 sm:bottom-7 sm:left-6" />
          </motion.div>

          {/* Lado do texto */}
          <div className="relative flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 120 40"
              className="mb-6 w-24 text-caramel"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <motion.path
                d="M4 30 C24 6 44 6 60 20 S96 34 116 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1 } }}
                transition={{ duration: 1.2, delay: 0.3, ease }}
              />
            </motion.svg>
            <Reveal delay={0.15}>
              <h2 className="section-title">Todo momento merece algo gostoso.</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-cocoa/75">
                Seja para começar a manhã ou aproveitar uma pausa durante a tarde, sempre existe uma boa razão para saborear algo especial.
              </p>
              <a href="#cardapio" className="btn-caramel group/btn mt-8">
                Conhecer o Cardápio
                <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-1" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { nav, waLink, messages } from '../data/site.js'
import WhatsAppIcon from './ui/WhatsAppIcon.jsx'

export function Logo({ light = false }) {
  return (
    <a href="#inicio" className="group flex flex-col leading-none" aria-label="Fran Massas — voltar ao início">
      <span className={`font-serif text-[26px] font-semibold tracking-tight ${light ? 'text-white' : 'text-caramel-dark'}`}>
        Fran <span className="italic">Massas</span>
      </span>
      <span className={`mt-1 text-[10.5px] font-medium tracking-[0.22em] ${light ? 'text-butter-soft' : 'text-caramel'}`}>
        PADARIA &amp; CAFETERIA
      </span>
    </a>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 shadow-soft backdrop-blur-md' : 'bg-cream/70 backdrop-blur-sm'
      }`}
    >
      <div className="container-page flex h-[76px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative text-[15px] font-medium text-cocoa/80 transition-colors hover:text-caramel-dark after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-caramel after:transition-all hover:after:w-full"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={waLink(messages.general)} target="_blank" rel="noopener noreferrer" className="btn-primary hidden !min-h-[44px] !px-5 sm:inline-flex">
            <WhatsAppIcon size={18} /> Fazer Pedido
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className="grid h-11 w-11 place-items-center rounded-full border border-caramel/30 bg-white text-caramel-dark lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="border-t border-caramel/15 bg-white lg:hidden"
          >
            <nav aria-label="Menu mobile" className="container-page py-4">
              <ul className="flex flex-col">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-[48px] items-center border-b border-cream text-lg font-medium text-cocoa"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href={waLink(messages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-5 w-full"
              >
                <WhatsAppIcon size={18} /> Fazer Pedido
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

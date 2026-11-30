import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { waLink, messages } from '../data/site.js'
import WhatsAppIcon from './ui/WhatsAppIcon.jsx'

export default function WhatsAppFloat() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={waLink(messages.general)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Fazer pedido pelo WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-5 right-5 z-40 grid h-[60px] w-[60px] place-items-center rounded-full bg-[#25D366] text-white shadow-lift sm:bottom-7 sm:right-7"
        >
          <WhatsAppIcon size={30} />
        </motion.a>
      )}
    </AnimatePresence>
  )
}

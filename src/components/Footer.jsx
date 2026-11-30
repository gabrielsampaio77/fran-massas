import { Facebook, Instagram, MapPin } from 'lucide-react'
import { business, fullAddress, nav, socials, waLink, messages } from '../data/site.js'
import WhatsAppIcon from './ui/WhatsAppIcon.jsx'

export default function Footer() {
  const socialLinks = [
    { href: socials.instagram, label: 'Instagram', Icon: Instagram },
    { href: socials.facebook, label: 'Facebook', Icon: Facebook },
  ].filter((s) => s.href)

  return (
    <footer className="bg-caramel-dark text-white">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.3fr]">
        <div>
          <a href="#inicio" aria-label="Fran Massas — voltar ao início" className="inline-block rounded-3xl bg-cream px-6 py-4">
            <img src="/logo.png" alt="Fran Massas Padaria e Cafeteria" width="900" height="641" loading="lazy" className="h-24 w-auto" />
          </a>
          <p className="mt-5 max-w-xs font-serif text-lg italic text-butter-soft">{business.slogan}</p>
          <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-white/80">
            Padaria e cafeteria em Ji-Paraná, com pães, cafés e delícias para o café da manhã e o lanche da tarde.
          </p>
          {socialLinks.length > 0 && (
            <div className="mt-5 flex gap-3">
              {socialLinks.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:bg-white/20">
                  <Icon size={19} />
                </a>
              ))}
            </div>
          )}
        </div>

        <nav aria-label="Rodapé">
          <p className="font-serif text-lg font-semibold text-butter-soft">Navegação</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-[15px] text-white/80 transition hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-serif text-lg font-semibold text-butter-soft">Contato</p>
          <p className="mt-4 flex gap-2.5 text-[15px] leading-relaxed text-white/80">
            <MapPin size={18} className="mt-1 shrink-0" /> {fullAddress()}
          </p>
          <a href={waLink(messages.general)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2.5 text-[15px] font-medium text-white hover:text-butter-soft">
            <WhatsAppIcon size={18} /> {business.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="container-page py-5 text-sm text-white/65">
          © {new Date().getFullYear()} {business.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}

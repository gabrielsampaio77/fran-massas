import { Clock, MapPin, Navigation, Phone, Truck } from 'lucide-react'
import { business, fullAddress, hours, links, waLink, messages } from '../data/site.js'
import Reveal from './ui/Reveal.jsx'
import WhatsAppIcon from './ui/WhatsAppIcon.jsx'

export default function Location() {
  return (
    <section id="localizacao" className="bg-cream py-20 sm:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
        <Reveal>
          <p className="eyebrow mb-3">Localização</p>
          <h2 className="section-title">Venha conhecer a Fran Massas.</h2>

          <dl className="mt-9 space-y-6">
            <div className="flex gap-4">
              <dt className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-butter text-caramel-dark">
                <MapPin size={20} /><span className="sr-only">Endereço</span>
              </dt>
              <dd>
                <p className="font-bold text-cocoa">{business.name}</p>
                <p className="mt-0.5 text-cocoa/75">{fullAddress()}</p>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-butter text-caramel-dark">
                <Phone size={20} /><span className="sr-only">WhatsApp</span>
              </dt>
              <dd className="self-center">
                <a href={waLink(messages.general)} target="_blank" rel="noopener noreferrer" className="font-medium text-cocoa hover:text-caramel-dark">
                  WhatsApp: {business.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-butter text-caramel-dark">
                <Truck size={20} /><span className="sr-only">Entrega</span>
              </dt>
              <dd className="self-center text-cocoa/75">{business.delivery.note}</dd>
            </div>
            <div className="flex gap-4">
              <dt className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-butter text-caramel-dark">
                <Clock size={20} /><span className="sr-only">Horário de funcionamento</span>
              </dt>
              <dd className="self-center">
                {hours.length > 0 ? (
                  <ul className="space-y-1">
                    {hours.map((h) => (
                      <li key={h.days} className="flex flex-wrap gap-x-3 text-cocoa/80">
                        <span className="font-medium text-cocoa">{h.days}</span>
                        <span className="whitespace-nowrap">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-cocoa/75">Horários: consulte pelo WhatsApp.</p>
                )}
              </dd>
            </div>
          </dl>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={links.directions} target="_blank" rel="noopener noreferrer" className="btn-caramel">
              <Navigation size={18} /> Como chegar
            </a>
            <a href={waLink(messages.general)} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <WhatsAppIcon size={18} /> Falar pelo WhatsApp
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="overflow-hidden rounded-[2rem] bg-white p-2 shadow-soft">
          <iframe
            title="Mapa da Fran Massas Padaria e Cafeteria em Ji-Paraná"
            src={links.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[340px] w-full rounded-[1.6rem] border-0 sm:h-[440px] lg:h-full lg:min-h-[460px]"
            allowFullScreen
          />
        </Reveal>
      </div>
    </section>
  )
}

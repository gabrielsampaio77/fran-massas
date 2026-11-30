import { ExternalLink, Quote } from 'lucide-react'
import { business, links, reviews } from '../data/site.js'
import Reveal from './ui/Reveal.jsx'
import Stars from './ui/Stars.jsx'

const initials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join('')

export default function Reviews() {
  return (
    <section id="avaliacoes" className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-xl">
            <p className="eyebrow mb-3">Avaliações</p>
            <h2 className="section-title">Quem conhece, recomenda.</h2>
          </Reveal>

          <Reveal delay={0.1} className="flex items-center gap-5 rounded-3xl bg-cream px-6 py-5">
            <span className="font-serif text-5xl font-semibold text-caramel-dark">{business.rating.value}</span>
            <div>
              <Stars size={18} />
              <p className="mt-1 text-sm text-cocoa/70">
                de 5 estrelas no Google<br />
                {business.rating.count} avaliações
              </p>
            </div>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal as="li" key={r.author} delay={0.1 * i}>
              <figure className="flex h-full flex-col rounded-3xl bg-cream p-7 transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <Stars size={16} />
                <Quote size={26} className="text-butter" fill="currentColor" strokeWidth={0} />
              </div>
              <blockquote className="mt-5 flex-1 text-[16px] leading-relaxed text-cocoa/85">“{r.text}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-caramel/15 pt-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-butter text-sm font-bold text-caramel-dark">
                  {initials(r.author)}
                </span>
                <span>
                  <span className="block text-sm font-bold text-cocoa">{r.author}</span>
                  <span className="text-xs text-cocoa/55">Avaliação no Google</span>
                </span>
              </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <a href={links.reviews} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            Ver avaliações no Google <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}

import { ArrowRight } from 'lucide-react'
import { images } from '../data/site.js'
import Photo from './ui/Photo.jsx'
import Reveal from './ui/Reveal.jsx'

export default function CafeBanner() {
  return (
    <section className="bg-white pb-20 sm:pb-28">
      <div className="container-page">
        <div className="grid overflow-hidden rounded-[2rem] bg-butter-soft lg:grid-cols-2">
          <Reveal y={0} className="relative min-h-[300px] sm:min-h-[380px]">
            <Photo image={images.cafe} className="absolute inset-0" />
          </Reveal>
          <div className="relative flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <svg aria-hidden="true" viewBox="0 0 120 40" className="mb-6 w-24 text-caramel">
              <path d="M4 30 C24 6 44 6 60 20 S96 34 116 10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <Reveal>
              <h2 className="section-title">Todo momento merece algo gostoso.</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-cocoa/75">
                Seja para começar a manhã ou aproveitar uma pausa durante a tarde, sempre existe uma boa razão para saborear algo especial.
              </p>
              <a href="#cardapio" className="btn-caramel group mt-8">
                Conhecer o Cardápio
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Heart, Snowflake, ThumbsUp } from 'lucide-react'
import { images } from '../data/site.js'
import Photo from './ui/Photo.jsx'
import Reveal from './ui/Reveal.jsx'

// Diferenciais baseados no que os clientes escreveram nas avaliações do Google.
const highlights = [
  { icon: Heart, title: 'Produtos elogiados pelos clientes', text: 'Saborosos, fresquinhos e de qualidade, segundo quem já provou.' },
  { icon: Snowflake, title: 'Ambiente acolhedor e climatizado', text: 'Um cantinho para o café da manhã e os lanches da tarde.' },
  { icon: ThumbsUp, title: 'Atendimento bem avaliado', text: 'Nota 5,0 no Google, com elogios ao atendimento.' },
]

export default function About() {
  return (
    <section id="sobre" className="bg-white py-20 sm:py-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal x={-24} y={0} className="relative">
          <div aria-hidden="true" className="absolute -bottom-5 -right-5 h-2/3 w-2/3 rounded-[2rem] bg-butter-soft" />
          <Photo image={images.about} className="relative aspect-[5/4] rounded-[2rem] shadow-soft sm:aspect-[4/3.4]" />
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow mb-3">Sobre a Fran Massas</p>
            <h2 className="section-title">Um cantinho especial para os seus melhores momentos.</h2>
            <p className="mt-5 text-lg leading-relaxed text-cocoa/75">
              A Fran Massas é uma padaria e cafeteria em Ji-Paraná, onde você encontra opções para começar o dia com sabor ou
              aproveitar uma pausa gostosa. Com um ambiente acolhedor e produtos elogiados pelos clientes, é uma ótima escolha
              para seu café da manhã ou lanche da tarde.
            </p>
          </Reveal>

          <ul className="mt-9 grid gap-4">
            {highlights.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={0.1 * i} className="flex gap-4 rounded-2xl bg-cream p-4 sm:p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-butter text-caramel-dark">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="font-sans text-base font-bold text-cocoa">{title}</h3>
                  <p className="mt-0.5 text-[15px] text-cocoa/70">{text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

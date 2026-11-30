import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, subtitle, center = false, className = '' }) {
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="mt-4 text-lg leading-relaxed text-cocoa/75">{subtitle}</p>}
    </Reveal>
  )
}

import { Star } from 'lucide-react'

export default function Stars({ size = 16, className = '' }) {
  return (
    <span className={`inline-flex gap-0.5 text-caramel ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  )
}

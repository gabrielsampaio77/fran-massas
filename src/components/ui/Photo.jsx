import { useState } from 'react'
import Illustration from './Illustration.jsx'

/**
 * Mostra a fotografia de /public/images. Se o arquivo ainda não existir,
 * exibe uma ilustração no lugar — o layout nunca quebra.
 */
export default function Photo({ image, className = '', imgClassName = '', priority = false, sizes }) {
  const [failed, setFailed] = useState(!image?.src)

  return (
    // 'relative' só quando o pai não pediu outro posicionamento (absolute/fixed).
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative '}overflow-hidden ${className}`}>
      {failed ? (
        <Illustration art={image?.art} title={image?.alt} className="absolute inset-0 h-full w-full" />
      ) : (
        <img
          src={image.src}
          alt={image.alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchpriority={priority ? 'high' : undefined}
          decoding="async"
          sizes={sizes}
          onError={() => setFailed(true)}
          style={image.position ? { objectPosition: image.position } : undefined}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  )
}

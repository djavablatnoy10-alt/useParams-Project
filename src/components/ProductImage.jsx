import { useState } from 'react'
import { ImageOff } from 'lucide-react'

export default function ProductImage({ sources, alt, lazy = false }) {
  const [index, setIndex] = useState(0)
  const src = sources[index]

  if (!src) {
    return (
      <span className="image-placeholder" role={alt ? 'img' : undefined}
        aria-label={alt ? alt + ' unavailable' : undefined} aria-hidden={alt ? undefined : true}>
        <ImageOff size={24} />
      </span>
    )
  }

  return <img src={src} alt={alt} loading={lazy ? 'lazy' : undefined} onError={() => setIndex(index + 1)} />
}

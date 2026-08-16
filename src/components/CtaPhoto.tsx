'use client'

interface CtaPhotoProps {
  src: string
  alt: string
  position?: string
  compact?: boolean
}

export default function CtaPhoto({ src, alt, position = 'center', compact = false }: CtaPhotoProps) {
  return (
    <figure className={`cta-photo ${compact ? 'cta-photo-compact' : ''}`}>
      <img src={src} alt={alt} style={{ objectPosition: position }} />
    </figure>
  )
}

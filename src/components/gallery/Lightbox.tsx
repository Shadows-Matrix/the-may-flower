import { useCallback, useEffect, useRef } from 'react'
import type { GalleryImage } from '../../data/gallery'
import { Icon } from '../ui/Icon'

type LightboxProps = {
  images: GalleryImage[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

export function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const current = images[index]

  const prev = useCallback(() => onNavigate((index - 1 + images.length) % images.length), [index, images.length, onNavigate])
  const next = useCallback(() => onNavigate((index + 1) % images.length), [index, images.length, onNavigate])

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose, prev, next])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${index + 1} of ${images.length}: ${current.alt}`}
      className="fixed inset-0 z-[60] flex flex-col bg-charcoal-950/96 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <p className="text-xs tracking-[0.25em] text-cream-200/70 uppercase">
          {index + 1} / {images.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-50/25 text-cream-50 transition-colors hover:border-gold-400 hover:text-gold-400"
          aria-label="Close gallery"
        >
          <Icon name="close" size={22} />
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center gap-2 px-2 sm:gap-6 sm:px-6">
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); prev() }}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream-50/25 text-cream-50 transition-colors hover:border-gold-400 hover:text-gold-400 sm:h-12 sm:w-12"
          aria-label="Previous image"
        >
          <Icon name="arrow-left" size={20} />
        </button>

        <figure className="flex h-full max-h-[80vh] min-w-0 flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-full max-w-full rounded-lg object-contain shadow-soft"
          />
          <figcaption className="mt-4 max-w-xl px-2 text-center text-sm text-cream-200/80">
            {current.alt}
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); next() }}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream-50/25 text-cream-50 transition-colors hover:border-gold-400 hover:text-gold-400 sm:h-12 sm:w-12"
          aria-label="Next image"
        >
          <Icon name="arrow-right" size={20} />
        </button>
      </div>
    </div>
  )
}

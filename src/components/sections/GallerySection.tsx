import { useMemo, useState } from 'react'
import { galleryCategories, galleryImages } from '../../data/gallery'
import { Lightbox } from '../gallery/Lightbox'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function GallerySection() {
  const [category, setCategory] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered = useMemo(
    () => (category === 'all' ? galleryImages : galleryImages.filter((img) => img.category === category)),
    [category],
  )

  return (
    <section id="gallery" className="bg-charcoal-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="light"
          eyebrow="Gallery"
          title="A Glimpse Inside"
          subtitle="A little look at the food, coffee and atmosphere that make The Mayflower special."
        />

        <Reveal delay={100}>
          <div role="tablist" aria-label="Gallery categories" className="mt-12 flex flex-wrap justify-center gap-2">
            {galleryCategories.map((cat) => {
              const isActive = cat.id === category
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-full border px-4 py-2 text-sm tracking-wide transition-all duration-300 ${
                    isActive
                      ? 'border-gold-400 bg-gold-500 text-charcoal-950'
                      : 'border-cream-50/20 text-cream-100/75 hover:border-gold-500/50 hover:text-gold-300'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="mt-12 columns-2 gap-4 md:columns-3 [column-fill:balance] lg:gap-5">
          {filtered.map((image, i) => (
            <button
              key={`${category}-${image.src}`}
              type="button"
              onClick={() => setLightboxIndex(i)}
              className="group relative mb-4 block w-full overflow-hidden rounded-xl focus-visible:outline-gold-400 lg:mb-5"
              aria-label={`Open image: ${image.alt}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  image.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
                }`}
              />
              <span className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-charcoal-950/70 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-sm text-cream-50">{image.alt}</span>
              </span>
            </button>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-cream-200/50">
          Tap any photo to view it in full size.
        </p>
      </div>

      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <Lightbox
          images={filtered}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  )
}

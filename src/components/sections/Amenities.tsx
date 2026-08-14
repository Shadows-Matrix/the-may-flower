import { amenities } from '../../data/restaurant'
import { Reveal } from '../ui/Reveal'
import { Icon, type IconName } from '../ui/Icon'
import { SectionHeading } from '../ui/SectionHeading'

export function Amenities() {
  return (
    <section className="bg-cream-100 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Amenities"
          title="The Comforts of Home"
          subtitle="The practical touches that make your visit smoother, every single time."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {amenities.map((amenity, i) => (
            <Reveal key={`${amenity.title}-${i}`} delay={(i % 4) * 80}>
              <div className="flex h-full flex-col items-center gap-3 rounded-2xl border border-charcoal-900/8 bg-cream-50 px-4 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-card">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500/12 text-gold-600">
                  <Icon name={amenity.icon as IconName} size={22} />
                </span>
                <span className="text-sm font-medium text-charcoal-800">{amenity.title}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

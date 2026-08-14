import { familyHighlights } from '../../data/restaurant'
import { Reveal } from '../ui/Reveal'
import { Icon } from '../ui/Icon'
import { Button } from '../ui/Button'

export function FamilySection() {
  return (
    <section className="overflow-hidden bg-cream-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-2xl shadow-soft">
                <img
                  src="/images/family.jpg"
                  alt="A family sharing a relaxed meal together at The Mayflower"
                  className="aspect-[5/4] w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="absolute -top-5 left-6 rounded-full bg-gold-500 px-5 py-2 text-sm font-semibold text-charcoal-950 shadow-card">
                Family-friendly since day one
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">
                <span aria-hidden="true" className="h-px w-8 bg-gold-500/60" />
                Families Welcome
              </p>
              <h2 className="font-display text-4xl leading-tight font-medium text-charcoal-900 text-balance sm:text-5xl">
                Made for Families
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-6 text-base leading-relaxed text-charcoal-700 sm:text-lg">
                Bring the whole family along. From high chairs for the little ones to a children's
                menu and changing tables, we've thought about the details that make a family meal
                feel easy and comfortable.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {familyHighlights.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-500 text-charcoal-950">
                      <Icon name="check" size={16} />
                    </span>
                    <span className="text-sm font-medium text-charcoal-800 sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={280}>
              <div className="mt-9">
                <Button href="#reserve" variant="primary">
                  Plan a Family Visit
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

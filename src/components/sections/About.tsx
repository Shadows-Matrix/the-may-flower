import { Reveal } from '../ui/Reveal'
import { Icon, type IconName } from '../ui/Icon'

const highlights: { icon: IconName; label: string }[] = [
  { icon: 'dinein', label: 'Cozy atmosphere' },
  { icon: 'star', label: 'Quality food' },
  { icon: 'coffee', label: 'Great coffee' },
  { icon: 'cake', label: 'Great desserts' },
  { icon: 'family', label: 'Family-friendly dining' },
  { icon: 'private', label: 'Private dining' },
  { icon: 'seat', label: 'Comfortable seating' },
  { icon: 'solo', label: 'Friendly service' },
]

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-2xl shadow-soft">
            <img
              src="/images/about.jpg"
              alt="Inside The Mayflower restaurant in Anna Nagar, Chennai"
              className="aspect-[4/5] w-full object-cover sm:aspect-[5/6]"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-gold-500/30 bg-charcoal-950 px-6 py-5 text-cream-50 shadow-card sm:block lg:-right-8">
            <p className="font-display text-3xl font-semibold text-gold-400">4.2 ★</p>
            <p className="mt-0.5 text-xs uppercase tracking-[0.2em] text-cream-200/80">
              869+ guest reviews
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">
              <span aria-hidden="true" className="h-px w-8 bg-gold-500/60" />
              Our Story
            </p>
            <h2 className="font-display text-4xl leading-tight font-medium text-charcoal-900 text-balance sm:text-5xl">
              More Than a Meal
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-6 text-base leading-relaxed text-charcoal-700 sm:text-lg">
              The Mayflower is a welcoming dining destination in the heart of Anna Nagar, Chennai —
              a place with a comfortable atmosphere, diverse food choices and experiences that suit
              families, groups and individual diners alike.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal-700 sm:text-lg">
              Whether it's a lazy coffee, a quick bite, a long lunch or a relaxed dinner, every visit
              is about good food and warm hospitality.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {highlights.map((h) => (
                <li key={h.label} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-500/12 text-gold-600">
                    <Icon name={h.icon} size={18} />
                  </span>
                  <span className="text-sm font-medium text-charcoal-800 sm:text-base">{h.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

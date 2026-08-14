import { restaurant } from '../../data/restaurant'
import { Reveal } from '../ui/Reveal'
import { Icon, type IconName } from '../ui/Icon'
import { Button } from '../ui/Button'
import { SectionHeading } from '../ui/SectionHeading'

const socialItems: { name: IconName; key: keyof typeof restaurant.social; label: string }[] = [
  { name: 'facebook', key: 'facebook', label: 'Facebook' },
  { name: 'instagram', key: 'instagram', label: 'Instagram' },
  { name: 'twitter', key: 'twitter', label: 'Twitter / X' },
  { name: 'youtube', key: 'youtube', label: 'YouTube' },
]

export function ContactSection() {
  const hasSocial = Object.values(restaurant.social).some(Boolean)

  return (
    <section id="contact" className="relative overflow-hidden bg-charcoal-950 py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(circle at 85% 20%, rgba(184,147,74,0.18), transparent 45%)',
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="light"
          eyebrow="Contact"
          title="Let's Make Plans"
          subtitle="Call, visit or reserve — we'd love to host you."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal>
            <div className="h-full rounded-3xl border border-cream-50/10 bg-charcoal-900/60 p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500 text-charcoal-950">
                <Icon name="pin" size={22} />
              </span>
              <h3 className="mt-5 font-display text-2xl font-medium text-cream-50">Visit Us</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream-200/80">
                {restaurant.address.lines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </p>
              <p className="mt-2 text-xs text-cream-200/60">{restaurant.address.plusCode}</p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="h-full rounded-3xl border border-cream-50/10 bg-charcoal-900/60 p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500 text-charcoal-950">
                <Icon name="phone" size={22} />
              </span>
              <h3 className="mt-5 font-display text-2xl font-medium text-cream-50">Call Us</h3>
              <a
                href={restaurant.phone.tel}
                className="mt-2 block text-lg text-gold-300 transition-colors hover:text-gold-400"
              >
                {restaurant.phone.display}
              </a>
              <p className="mt-2 text-sm text-cream-200/70">For reservations, takeaways & queries.</p>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="h-full rounded-3xl border border-cream-50/10 bg-charcoal-900/60 p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500 text-charcoal-950">
                <Icon name="clock" size={22} />
              </span>
              <h3 className="mt-5 font-display text-2xl font-medium text-cream-50">Hours</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream-200/80">
                Open until approximately 11:00 PM
              </p>
              <p className="mt-2 text-xs text-cream-200/60">Accepts reservations</p>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <div className="h-full rounded-3xl border border-cream-50/10 bg-charcoal-900/60 p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500 text-charcoal-950">
                <Icon name="dinein" size={22} />
              </span>
              <h3 className="mt-5 font-display text-2xl font-medium text-cream-50">Ready When You Are</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button href="#reserve" size="sm">Reserve</Button>
                <Button href={restaurant.links.mapsDirections} size="sm" variant="outline" target="_blank" rel="noopener noreferrer">
                  Directions
                </Button>
              </div>
            </div>
          </Reveal>
        </div>

        {hasSocial && (
          <Reveal delay={120}>
            <div className="mt-12 flex flex-col items-center gap-4">
              <p className="text-xs uppercase tracking-[0.3em] text-cream-200/60">Follow us</p>
              <div className="flex gap-3">
                {socialItems
                  .filter((s) => restaurant.social[s.key])
                  .map((s) => (
                    <a
                      key={s.key}
                      href={restaurant.social[s.key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`The Mayflower on ${s.label}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-50/20 text-cream-100 transition-all hover:-translate-y-0.5 hover:border-gold-400 hover:text-gold-400"
                    >
                      <Icon name={s.name} size={20} />
                    </a>
                  ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}

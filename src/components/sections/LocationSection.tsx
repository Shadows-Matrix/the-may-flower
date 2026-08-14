import { restaurant } from '../../data/restaurant'
import { Reveal } from '../ui/Reveal'
import { Icon } from '../ui/Icon'
import { Button } from '../ui/Button'

export function LocationSection() {
  return (
    <section id="location" className="bg-cream-100 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">
              <span aria-hidden="true" className="h-px w-8 bg-gold-500/60" />
              Find Us
            </p>
            <h2 className="font-display text-4xl leading-tight font-medium text-charcoal-900 text-balance sm:text-5xl">
              In the Heart of Anna Nagar
            </h2>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-charcoal-950 text-gold-400">
                  <Icon name="pin" size={22} />
                </span>
                <div>
                  <p className="font-medium text-charcoal-900">Address</p>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal-700">
                    {restaurant.address.lines.map((line) => (
                      <span key={line} className="block">{line}</span>
                    ))}
                  </p>
                  <p className="mt-1 text-sm text-charcoal-700/80">Plus code: {restaurant.address.plusCode}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-charcoal-950 text-gold-400">
                  <Icon name="phone" size={22} />
                </span>
                <div>
                  <p className="font-medium text-charcoal-900">Phone</p>
                  <a
                    href={restaurant.phone.tel}
                    className="mt-1 block text-lg text-charcoal-800 transition-colors hover:text-gold-600"
                  >
                    {restaurant.phone.display}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-charcoal-950 text-gold-400">
                  <Icon name="clock" size={22} />
                </span>
                <div>
                  <p className="font-medium text-charcoal-900">Hours</p>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal-700">
                    Open until approximately 11:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button
                href={restaurant.links.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                icon="pin"
                iconSide="left"
              >
                Get Directions
              </Button>
              <Button href={restaurant.phone.tel} variant="outline" icon="phone" iconSide="left">
                Call Restaurant
              </Button>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="flex flex-col gap-5">
              <div className="overflow-hidden rounded-3xl border border-charcoal-900/8 shadow-card">
                <iframe
                  src={restaurant.links.mapsEmbed}
                  title="Map showing the location of The Mayflower, Anna Nagar East, Chennai"
                  className="h-72 w-full border-0 sm:h-96"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="rounded-3xl border border-gold-500/25 bg-cream-50 p-6 shadow-card sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500 text-charcoal-950">
                    <Icon name="parking" size={22} />
                  </span>
                  <h3 className="font-display text-2xl font-medium text-charcoal-900">Easy Parking</h3>
                </div>
                <ul className="mt-4 grid gap-2 text-sm text-charcoal-700 sm:grid-cols-3">
                  {['Free parking lot', 'Free street parking', 'Plenty of parking'].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Icon name="check" size={16} className="text-gold-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

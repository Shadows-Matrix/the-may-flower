import { navigation, restaurant } from '../../data/restaurant'
import { Icon } from '../ui/Icon'

const serviceLinks = ['Dine-in', 'Takeaway', 'Delivery', 'Reservations']

export function Footer() {
  return (
    <footer className="border-t border-cream-50/10 bg-charcoal-950">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/70 font-display text-lg font-semibold text-gold-400">
                M
              </span>
              <span className="font-display text-xl font-semibold tracking-[0.18em] text-cream-50">
                THE MAYFLOWER
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream-200/75">
              "{restaurant.tagline}"
            </p>
          </div>

          <nav aria-label="Footer quick links">
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="text-sm text-cream-200/80 transition-colors hover:text-gold-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((item) => (
                <li key={item} className="text-sm text-cream-200/80">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">Contact</h3>
            <address className="mt-4 space-y-3 text-sm not-italic leading-relaxed text-cream-200/80">
              <p>
                {restaurant.address.lines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </p>
              <p>
                <a href={restaurant.phone.tel} className="transition-colors hover:text-gold-300">
                  {restaurant.phone.display}
                </a>
              </p>
              <p>{restaurant.hours.short}</p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-cream-50/10 pt-7 sm:flex-row">
          <p className="text-xs text-cream-200/60">
            © {new Date().getFullYear()} The Mayflower. All Rights Reserved.
          </p>
          <p className="flex items-center gap-2 text-xs text-cream-200/60">
            <Icon name="star" size={14} className="fill-gold-500 text-gold-500" />
            {restaurant.ratingLabel} · {restaurant.reviews}
          </p>
        </div>
      </div>
    </footer>
  )
}

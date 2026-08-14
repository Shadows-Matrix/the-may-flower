import type { MouseEvent } from 'react'
import { restaurant, reviewCategories } from '../../data/restaurant'
import { Reveal } from '../ui/Reveal'
import { Icon } from '../ui/Icon'
import { Button } from '../ui/Button'
import { SectionHeading } from '../ui/SectionHeading'

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-cream-100 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Guest Feedback"
          title="Loved by Our Guests"
          subtitle="A snapshot of what diners say about The Mayflower, based on 869+ public reviews."
        />

        <Reveal delay={120}>
          <div className="mt-14 rounded-3xl border border-charcoal-900/8 bg-cream-50 p-8 shadow-card sm:p-12">
            <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:gap-14">
              <div className="flex shrink-0 flex-col items-center lg:w-64">
                <div className="flex items-center gap-1" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon
                      key={i}
                      name="star"
                      size={26}
                      className={i < 4 ? 'fill-gold-500 text-gold-500' : 'fill-gold-500/25 text-gold-500/25'}
                    />
                  ))}
                </div>
                <p className="mt-4 font-display text-6xl font-semibold text-charcoal-900">
                  {restaurant.ratingLabel}
                </p>
                <p className="mt-2 text-sm uppercase tracking-[0.2em] text-charcoal-700">
                  {restaurant.reviews}
                </p>
                <div className="mt-6 h-px w-full bg-charcoal-900/10 lg:hidden" aria-hidden="true" />
              </div>

              <div className="w-full flex-1">
                <ul className="space-y-5">
                  {reviewCategories.map((cat) => (
                    <li key={cat.label}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="font-medium text-charcoal-800">{cat.label}</span>
                        <span className="text-gold-600">{cat.value.toFixed(1)}</span>
                      </div>
                      <div
                        className="h-2 w-full overflow-hidden rounded-full bg-charcoal-900/8"
                        role="presentation"
                      >
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-gold-600 to-gold-400"
                          style={{ width: `${(cat.value / 5) * 100}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm leading-relaxed text-charcoal-700">
                    Ratings summarised from public guest reviews. Individual review links can be
                    added from the data file.
                  </p>
                  <Button
                    href={restaurant.links.reviewsExternal || '#reviews'}
                    variant="outline"
                    className="shrink-0"
                    onClick={(e: MouseEvent) => {
                      if (!restaurant.links.reviewsExternal) e.preventDefault()
                    }}
                  >
                    {restaurant.links.reviewsLabel}
                    <Icon name="arrow-right" size={18} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

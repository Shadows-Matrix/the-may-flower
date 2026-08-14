import { restaurant } from '../../data/restaurant'
import { Reveal } from '../ui/Reveal'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'

export function OrderOnline() {
  const orderUrl = restaurant.links.orderOnline

  return (
    <section className="bg-cream-50 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-charcoal-950 px-6 py-16 text-center shadow-soft sm:px-12 sm:py-20">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: 'radial-gradient(circle at 15% 15%, rgba(184,147,74,0.25), transparent 45%), radial-gradient(circle at 85% 85%, rgba(184,147,74,0.18), transparent 45%)',
              }}
              aria-hidden="true"
            />
            <div className="relative">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/40 text-gold-400">
                <Icon name="delivery" size={26} />
              </span>
              <h2 className="mt-6 font-display text-4xl font-medium text-cream-50 text-balance sm:text-5xl">
                Hungry Already?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream-200/90 sm:text-lg">
                Enjoy your favourite dishes from The Mayflower wherever you are.
              </p>
              <div className="mt-9">
                {orderUrl ? (
                  <Button href={orderUrl} size="lg" target="_blank" rel="noopener noreferrer">
                    Order Online
                    <Icon name="arrow-right" size={20} />
                  </Button>
                ) : (
                  <Button href={restaurant.phone.tel} size="lg">
                    Call to Order
                    <Icon name="phone" size={20} />
                  </Button>
                )}
              </div>
              {!orderUrl && (
                <p className="mt-5 text-xs text-cream-200/60">
                  Online ordering link coming soon — call us at{' '}
                  <a href={restaurant.phone.tel} className="text-gold-300 underline-offset-4 hover:underline">
                    {restaurant.phone.display}
                  </a>{' '}
                  for takeaways and delivery.
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

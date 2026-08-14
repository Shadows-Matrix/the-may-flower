import { restaurant } from '../../data/restaurant'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      <img
        src="/images/hero.jpg"
        alt="Warm and inviting restaurant dining room at The Mayflower"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        decoding="async"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/80 via-charcoal-950/55 to-charcoal-950/90" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(20,16,12,0.55)_100%)]" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 pb-28 pt-36 text-center sm:px-6">
        <p
          className="animate-hero-fade mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold-300 sm:text-sm"
          style={{ animationDelay: '0.1s' }}
        >
          <span aria-hidden="true" className="h-px w-10 bg-gold-400/70" />
          Anna Nagar · Chennai
          <span aria-hidden="true" className="h-px w-10 bg-gold-400/70" />
        </p>

        <h1
          className="animate-hero-fade font-display text-5xl leading-[1.05] font-medium text-cream-50 text-balance sm:text-6xl md:text-7xl lg:text-8xl"
          style={{ animationDelay: '0.25s' }}
        >
          A Taste Worth <em className="text-gold-300">Remembering</em>
        </h1>

        <p
          className="animate-hero-fade mt-6 max-w-2xl text-base leading-relaxed text-cream-100/90 sm:text-lg md:text-xl"
          style={{ animationDelay: '0.4s' }}
        >
          {restaurant.heroSubheading}
        </p>

        <div
          className="animate-hero-fade mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4"
          style={{ animationDelay: '0.55s' }}
        >
          <Button href="#reserve" size="lg">
            Reserve a Table
            <Icon name="arrow-right" size={20} />
          </Button>
          <Button href="#menu" size="lg" variant="outline">
            Explore Menu
          </Button>
        </div>

        <p
          className="animate-hero-fade mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-cream-200/90 sm:text-base"
          style={{ animationDelay: '0.7s' }}
        >
          <span className="flex items-center gap-1.5 text-gold-300">
            <Icon name="star" size={16} className="fill-gold-400 text-gold-400" />
            {restaurant.rating}
          </span>
          <span aria-hidden="true" className="text-gold-500/60">·</span>
          <span>{restaurant.reviews}</span>
          <span aria-hidden="true" className="text-gold-500/60">·</span>
          <span>{restaurant.priceRange}</span>
        </p>
      </div>

      <a
        href="#about"
        aria-label="Scroll down to learn more"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-cream-200/70 transition-colors hover:text-gold-300"
      >
        <Icon name="chevron" size={30} />
      </a>
    </section>
  )
}

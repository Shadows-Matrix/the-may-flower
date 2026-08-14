import { features } from '../../data/restaurant'
import { Reveal } from '../ui/Reveal'
import { Icon, type IconName } from '../ui/Icon'
import { SectionHeading } from '../ui/SectionHeading'

export function Features() {
  return (
    <section className="bg-cream-100 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What to Expect"
          title="Little Details, Big Difference"
          subtitle="The small touches that make The Mayflower feel like home, from the first coffee of the day to a late-evening dessert."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 3) * 100}>
              <article className="group h-full rounded-2xl border border-charcoal-900/8 bg-cream-50 p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/40 hover:shadow-soft">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-charcoal-950 text-gold-400 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-charcoal-950">
                  <Icon name={feature.icon as IconName} size={24} />
                </span>
                <h3 className="mt-5 font-display text-2xl font-medium text-charcoal-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-700 sm:text-base">
                  {feature.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

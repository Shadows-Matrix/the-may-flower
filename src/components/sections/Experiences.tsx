import { experiences } from '../../data/restaurant'
import { Reveal } from '../ui/Reveal'
import { Icon, type IconName } from '../ui/Icon'
import { SectionHeading } from '../ui/SectionHeading'

export function Experiences() {
  return (
    <section id="experiences" className="bg-cream-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Dining Experiences"
          title="Something for Every Occasion"
          subtitle="However you like to dine, The Mayflower has a seat for you."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((exp, i) => (
            <Reveal key={exp.title} delay={(i % 3) * 100}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-charcoal-900/8 bg-cream-50 p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
                <span
                  aria-hidden="true"
                  className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gold-500/8 transition-transform duration-500 group-hover:scale-125"
                />
                <span className="relative flex h-13 w-13 items-center justify-center rounded-full bg-charcoal-950 text-gold-400 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-charcoal-950">
                  <Icon name={exp.icon as IconName} size={26} />
                </span>
                <h3 className="mt-5 font-display text-2xl font-medium text-charcoal-900">
                  {exp.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-700 sm:text-base">
                  {exp.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

import { offerings } from '../../data/restaurant'
import { Reveal } from '../ui/Reveal'
import { Icon, type IconName } from '../ui/Icon'
import { SectionHeading } from '../ui/SectionHeading'

export function Offerings() {
  return (
    <section className="bg-charcoal-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="light"
          eyebrow="Food & Offerings"
          title="A Menu with Something for Everyone"
          subtitle="From quick bites to private dining, and coffee to late-night food — explore what's on offer."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          {offerings.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 90}>
              <article className="group h-full rounded-2xl border border-cream-50/10 bg-charcoal-900/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 sm:p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/30 text-gold-400 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-charcoal-950">
                  <Icon name={item.icon as IconName} size={22} />
                </span>
                <h3 className="mt-4 font-display text-lg font-medium text-cream-50 sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-cream-200/70 sm:text-sm">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

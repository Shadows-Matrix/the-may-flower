import { services } from '../../data/restaurant'
import { Reveal } from '../ui/Reveal'
import { Icon, type IconName } from '../ui/Icon'
import { SectionHeading } from '../ui/SectionHeading'

export function Services() {
  return (
    <section id="services" className="bg-cream-100 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Whatever Works for You"
          subtitle="Dine in and enjoy the atmosphere, or take The Mayflower with you."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 100}>
              <article className="flex h-full items-start gap-4 rounded-2xl border border-charcoal-900/8 bg-cream-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-card">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-500/12 text-gold-600">
                  <Icon name={service.icon as IconName} size={22} />
                </span>
                <div>
                  <h3 className="font-medium text-charcoal-900">{service.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal-700">
                    {service.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

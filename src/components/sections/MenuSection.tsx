import { useState } from 'react'
import { menuCategories, menuNote } from '../../data/menu'
import { Reveal } from '../ui/Reveal'
import { Button } from '../ui/Button'
import { SectionHeading } from '../ui/SectionHeading'

export function MenuSection() {
  const [activeId, setActiveId] = useState(menuCategories[0].id)
  const active = menuCategories.find((c) => c.id === activeId) ?? menuCategories[0]

  return (
    <section id="menu" className="bg-charcoal-950 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="light"
          eyebrow="Our Menu"
          title="Made Fresh, Served with Care"
          subtitle={menuNote}
        />

        <Reveal delay={100}>
          <div
            role="tablist"
            aria-label="Menu categories"
            className="mt-12 flex gap-2 overflow-x-auto pb-3 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
          >
            {menuCategories.map((cat) => {
              const isActive = cat.id === activeId
              return (
                <button
                  key={cat.id}
                  role="tab"
                  id={`tab-${cat.id}`}
                  aria-selected={isActive}
                  aria-controls="menu-panel"
                  onClick={() => setActiveId(cat.id)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm tracking-wide transition-all duration-300 ${
                    isActive
                      ? 'border-gold-400 bg-gold-500 text-charcoal-950'
                      : 'border-cream-50/20 text-cream-100/75 hover:border-gold-500/50 hover:text-gold-300'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div
            id="menu-panel"
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            className="mt-10 rounded-3xl border border-cream-50/10 bg-charcoal-900/60 p-6 sm:p-10"
          >
            <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3 className="font-display text-3xl font-medium text-cream-50 sm:text-4xl">
                  {active.label}
                </h3>
                {active.description && (
                  <p className="mt-1 text-sm text-cream-200/70">{active.description}</p>
                )}
              </div>
              <span className="h-px flex-1 bg-cream-50/10 sm:mx-4" aria-hidden="true" />
              <p className="text-xs uppercase tracking-[0.2em] text-gold-400">
                Indicative prices
              </p>
            </div>

            <ul className="space-y-6">
              {active.items.map((item) => (
                <li key={item.name} className="flex items-baseline gap-4">
                  <div>
                    <h4 className="font-medium text-cream-50">{item.name}</h4>
                    <p className="mt-0.5 text-sm text-cream-200/70">{item.description}</p>
                  </div>
                  <span
                    className="mx-1 mb-1.5 flex-1 border-b border-dotted border-cream-50/20"
                    aria-hidden="true"
                  />
                  <span className="shrink-0 font-display text-lg text-gold-300">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-10 flex flex-col items-center gap-4 text-center">
            <Button href="#contact" variant="outline" size="lg">
              View Full Menu
              <span className="text-gold-500">·</span> Ask at the Restaurant
            </Button>
            <p className="max-w-xl text-xs leading-relaxed text-cream-200/60">
              {menuNote} Prices are indicative and may change.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

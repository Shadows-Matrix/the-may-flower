import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  subtitle?: ReactNode
  align?: 'center' | 'left'
  tone?: 'dark' | 'light'
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'dark',
}: SectionHeadingProps) {
  const onLight = tone === 'light'
  const centered = align === 'center'

  return (
    <Reveal
      className={`max-w-2xl ${centered ? 'mx-auto text-center' : 'text-left'}`}
    >
      <p
        className={`mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] ${
          centered ? 'justify-center' : ''
        } ${onLight ? 'text-gold-400' : 'text-gold-600'}`}
      >
        <span aria-hidden="true" className={`h-px w-8 ${onLight ? 'bg-gold-400/60' : 'bg-gold-500/60'}`} />
        {eyebrow}
        <span aria-hidden="true" className={`h-px w-8 ${onLight ? 'bg-gold-400/60' : 'bg-gold-500/60'}`} />
      </p>
      <h2
        className={`font-display text-4xl leading-tight font-medium text-balance sm:text-5xl ${
          onLight ? 'text-cream-50' : 'text-charcoal-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            onLight ? 'text-cream-200/90' : 'text-charcoal-700'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}

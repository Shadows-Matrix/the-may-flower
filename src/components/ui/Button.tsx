import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Icon, type IconName } from './Icon'

type Variant = 'primary' | 'outline' | 'ghost' | 'light'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold-500 cursor-pointer'

const variants: Record<Variant, string> = {
  primary:
    'bg-gold-500 text-charcoal-950 hover:bg-gold-400 shadow-[0_10px_30px_-10px_rgba(184,147,74,0.7)] hover:shadow-[0_14px_36px_-10px_rgba(184,147,74,0.85)] hover:-translate-y-0.5',
  outline:
    'border border-gold-500/60 text-gold-400 hover:bg-gold-500/10 hover:border-gold-400 hover:-translate-y-0.5',
  ghost: 'text-gold-400 hover:text-gold-300 hover:bg-gold-500/10',
  light:
    'bg-cream-50 text-charcoal-900 hover:bg-cream-100 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] hover:-translate-y-0.5',
}

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm sm:text-base',
  lg: 'px-8 py-4 text-base',
}

type CommonProps = {
  variant?: Variant
  size?: Size
  icon?: IconName
  iconSide?: 'left' | 'right'
  children: ReactNode
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }

type ButtonAsAnchor = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

type ButtonProps = ButtonAsButton | ButtonAsAnchor

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', icon, iconSide = 'right', children, className, ...rest } = props
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className ?? ''}`
  const inner = (
    <>
      {icon && iconSide === 'left' && <Icon name={icon} size={18} />}
      {children}
      {icon && iconSide === 'right' && <Icon name={icon} size={18} />}
    </>
  )

  if ('href' in props && props.href) {
    return (
      <a href={props.href} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {inner}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {inner}
    </button>
  )
}

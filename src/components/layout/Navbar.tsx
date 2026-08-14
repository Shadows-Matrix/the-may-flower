import { useEffect, useState } from 'react'
import { navigation, restaurant } from '../../data/restaurant'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(`#${visible[0].target.id}`)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleNavClick = (href: string) => {
    setMenuOpen(false)
    requestAnimationFrame(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-charcoal-950/92 shadow-lg shadow-black/20 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          className="flex items-center gap-2"
          aria-label="The Mayflower — back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/70 font-display text-lg font-semibold text-gold-400">
            M
          </span>
          <span className="font-display text-xl font-semibold tracking-[0.18em] text-cream-50 sm:text-2xl">
            THE MAYFLOWER
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(item.href)
                }}
                className={`relative pb-1 text-sm tracking-wide transition-colors ${
                  active === item.href ? 'text-gold-400' : 'text-cream-100/85 hover:text-cream-50'
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px bg-gold-400 transition-all duration-300 ${
                    active === item.href ? 'w-full' : 'w-0'
                  }`}
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Button href="#reserve" size="sm" className="hidden sm:inline-flex" onClick={(e) => { e.preventDefault(); handleNavClick('#reserve') }}>
            Reserve a Table
          </Button>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-50/25 text-cream-50 transition-colors hover:border-gold-400 hover:text-gold-400 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`lg:hidden ${menuOpen ? 'block' : 'hidden'}`}
      >
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-cream-50/10 bg-charcoal-950/97 px-4 pt-2 pb-8 backdrop-blur-md sm:px-6">
          <ul className="divide-y divide-cream-50/8">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(item.href)
                  }}
                  className={`flex items-center justify-between py-4 font-display text-2xl ${
                    active === item.href ? 'text-gold-400' : 'text-cream-50'
                  }`}
                >
                  {item.label}
                  <Icon name="arrow-right" size={18} className="text-gold-500/60" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3">
            <Button href="#reserve" onClick={(e) => { e.preventDefault(); handleNavClick('#reserve') }}>
              Reserve a Table
            </Button>
            <a
              href={restaurant.phone.tel}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-500/60 px-6 py-3 text-sm font-medium tracking-wide text-gold-400 transition-colors hover:bg-gold-500/10"
            >
              <Icon name="phone" size={18} />
              {restaurant.phone.display}
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

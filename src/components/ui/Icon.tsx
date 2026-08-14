import type { SVGProps } from 'react'

const paths: Record<string, React.ReactNode> = {
  // Coffee & desserts
  coffee: (
    <>
      <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
      <path d="M3 8h14v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8Z" />
      <path d="M6 2v2M10 2v2M14 2v2" />
    </>
  ),
  cake: (
    <>
      <path d="M4 21v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7" />
      <path d="M4 21h16" />
      <path d="M8 12V9a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3" />
      <path d="M12 7V4" />
    </>
  ),
  leaf: (
    <>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </>
  ),
  // People & occasions
  family: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20v-1.5A5 5 0 0 1 7.5 13.5h3a5 5 0 0 1 5 5V20" />
      <circle cx="17.5" cy="9" r="2.5" />
      <path d="M16.5 14h1.5a3.5 3.5 0 0 1 3.5 3.5V20" />
    </>
  ),
  group: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M2.5 20v-1.5A4.5 4.5 0 0 1 7 14h4a4.5 4.5 0 0 1 4.5 4.5V20" />
      <path d="M16 4.5a3 3 0 1 1 0 6" />
      <path d="M18 14h.5a3.5 3.5 0 0 1 3.5 3.5V20" />
    </>
  ),
  solo: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2" />
    </>
  ),
  private: (
    <>
      <path d="M4 20h16" />
      <rect x="5" y="4" width="14" height="12" rx="2" />
      <path d="M8 11h8" />
      <path d="M9 4V2.5M15 4V2.5" />
    </>
  ),
  moon: (
    <>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </>
  ),
  lunch: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
    </>
  ),
  dinner: (
    <>
      <path d="M6 3v6a2 2 0 0 0 4 0V3" />
      <path d="M8 3v18" />
      <path d="M15 3h1a4 4 0 0 1 0 8h-1" />
      <path d="M15 11v10" />
    </>
  ),
  // Services
  dinein: (
    <>
      <path d="M4 20h16" />
      <path d="M6 20V9a6 6 0 0 1 12 0v11" />
      <path d="M9 20v-6a3 3 0 0 1 6 0v6" />
    </>
  ),
  takeaway: (
    <>
      <path d="M4 20h10V4H4v16Z" />
      <path d="M4 9h10" />
      <path d="M14 8l4 2v8l-4 2" />
    </>
  ),
  kerbside: (
    <>
      <path d="M5 11h14l-1.5 8a2 2 0 0 1-2 1.6H8.5a2 2 0 0 1-2-1.6L5 11Z" />
      <path d="M8 11l1-5h6l1 5" />
      <circle cx="8" cy="19" r="1.2" />
      <circle cx="16" cy="19" r="1.2" />
    </>
  ),
  nodelivery: (
    <>
      <path d="M3 3l18 18" />
      <path d="M2 7h4l1 2h3" />
      <path d="M10 9l2 4" />
      <path d="M10 9v5h7" />
      <path d="M17 9h4l2 5" />
      <path d="M13 14h5" />
      <circle cx="7" cy="17" r="1.5" />
      <circle cx="17" cy="17" r="1.5" />
    </>
  ),
  delivery: (
    <>
      <path d="M2 7h4l1.5 2h5L13 6h4a1 1 0 0 1 1 1v7h2" />
      <path d="M20 14h3v3a1 1 0 0 1-1 1h-1" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
      <path d="M9 18h6" />
    </>
  ),
  onsite: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v4.5l3 2" />
    </>
  ),
  // Offerings
  halal: (
    <>
      <path d="M12 3c4.5 3.5 6.5 7 6.5 10a6.5 6.5 0 1 1-13 0c0-3 2-6.5 6.5-10Z" />
      <path d="M9.5 12.5l1.7 1.7 3.3-3.4" />
    </>
  ),
  organic: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  quick: (
    <>
      <path d="M4 12a8 8 0 0 1 13-6.2L20 8" />
      <path d="M20 4v4h-4" />
      <path d="M20 12a8 8 0 0 1-13 6.2L4 16" />
      <path d="M4 20v-4h4" />
    </>
  ),
  smallplates: (
    <>
      <path d="M12 3l2 5h5l-4 3.5L16.5 17 12 14 7.5 17 9 11.5 5 8h5l2-5Z" />
    </>
  ),
  vegan: (
    <>
      <path d="M2 22c4 0 6-2 8-7 1.3-3.3 3-6.5 8-10 1.5 4.5.5 9-2 11.5" />
      <path d="M2 22C7 20 10 17 12.5 13.5" />
    </>
  ),
  vegetarian: (
    <>
      <path d="M12 21c-4-3.5-6.5-6.5-6.5-10A6.5 6.5 0 0 1 12 4.5 6.5 6.5 0 0 1 18.5 11c0 3.5-2.5 6.5-6.5 10Z" />
      <path d="M12 21V4.5" />
    </>
  ),
  // Amenities
  wifi: (
    <>
      <path d="M2.5 8.5a15 15 0 0 1 19 0" />
      <path d="M5.5 12a10.5 10.5 0 0 1 13 0" />
      <path d="M8.5 15.5a6 6 0 0 1 7 0" />
      <circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  restroom: (
    <>
      <rect x="3" y="9" width="4" height="6" rx="1" />
      <circle cx="5" cy="6" r="1.5" />
      <path d="M14.5 9l-1.5 6M13 9l3.5 0M14.8 12h2.2" />
      <path d="M17 15h.01" />
      <rect x="19" y="9" width="2" height="6" />
    </>
  ),
  toilet: (
    <>
      <circle cx="9" cy="7" r="2" />
      <path d="M7 11h4l1 8h-2l-.7-5" />
      <path d="M17 7h.01" />
      <path d="M16 11h2l.5 8h-3" />
    </>
  ),
  seat: (
    <>
      <path d="M5 3v18" />
      <path d="M9 3v6" />
      <path d="M9 9h6l1 6h-4" />
      <path d="M19 3v18" />
    </>
  ),
  parking: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M9.5 16V8h3.5a2.5 2.5 0 0 1 0 5H9.5" />
    </>
  ),
  street: (
    <>
      <path d="M3 21l18-6" />
      <path d="M3 21h18" />
      <path d="M7 21v-3M12 20v-3M17 18.5v-2.5" />
    </>
  ),
  // Contact / UI
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9Z" />
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </>
  ),
  star: (
    <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.4l1.1-6.5L2.6 9.3l6.5-.9L12 2.5Z" />
  ),
  menu: (
    <>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12M18 6L6 18" />
    </>
  ),
  'arrow-right': (
    <>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </>
  ),
  'arrow-left': (
    <>
      <path d="M20 12H4M10 6l-6 6 6 6" />
    </>
  ),
  chevron: (
    <>
      <path d="M6 9l6 6 6-6" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20v-1.5A5 5 0 0 1 7.5 13.5h3a5 5 0 0 1 5 5V20" />
      <path d="M16 11a3.5 3.5 0 0 0 0-7" />
      <path d="M18.5 13.5a5 5 0 0 1 3 4.6V20" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21Z" />
      <path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .5c-.7-.4-1.3-1-1.7-1.7l.5-1-1-2L9 9Z" />
    </>
  ),
  facebook: (
    <path d="M14 8h3V5h-3a3 3 0 0 0-3 3v2H8v3h3v6h3v-6h3l1-3h-4V8a1 1 0 0 1 1-1Z" />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  twitter: (
    <path d="M4 4l7.5 10L4.5 20h2l5.8-4.9L17 20h3l-7.8-10.4L19.5 4h-2l-5.2 4.4L7 4H4Z" />
  ),
  youtube: (
    <>
      <rect x="2.5" y="6" width="19" height="12" rx="3" />
      <path d="M10.5 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" />
    </>
  ),
  check: (
    <>
      <path d="M5 13l4 4L19 7" />
    </>
  ),
  quote: (
    <path d="M10 7H6a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v1c0 1.7-1 2.6-2 3v1c3 0 5-2 5-5V9a2 2 0 0 0-1-2Zm9 0h-4a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v1c0 1.7-1 2.6-2 3v1c3 0 5-2 5-5V9a2 2 0 0 0-1-2Z" />
  ),
}

export type IconName = keyof typeof paths

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName
  size?: number
}

export function Icon({ name, size = 24, ...rest }: IconProps) {
  const strokeProps = ['star', 'quote', 'facebook', 'twitter', 'youtube'].includes(name)
    ? {}
    : { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      {...strokeProps}
      {...rest}
    >
      {paths[name]}
    </svg>
  )
}

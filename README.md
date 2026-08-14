# The Mayflower — Restaurant Website

A premium, responsive single-page website for **The Mayflower**, a restaurant in Anna Nagar East, Chennai.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Zero third-party UI dependencies (icons and animations are hand-built)

## Getting Started

```bash
npm install
npm run dev        # start dev server
npm run build      # production build → dist/
npm run preview    # preview the production build
npm run lint       # run oxlint
```

## Project Structure

```
src/
  components/
    layout/        # Navbar, Footer
    sections/      # One file per page section (Hero, Menu, Gallery, …)
    gallery/       # Lightbox modal
    ui/            # Button, Icon, Reveal, SectionHeading
  data/            # ← ALL editable content lives here
  App.tsx
  index.css        # Tailwind theme (colors, fonts, animations)
index.html         # SEO meta + structured data (schema.org)
public/images/     # Restaurant photos (replace with real ones)
```

## Editing Content

Everything the restaurant owner or developer needs to change is in the **`src/data/`** folder:

| File | What it controls |
| --- | --- |
| `restaurant.ts` | Name, address, phone, hours, rating, links (ordering, directions, maps, reviews, social), services, amenities, reservation settings |
| `menu.ts` | Menu categories + items. **Items are marked `sample: true` placeholders — replace them with the real menu before publishing.** |
| `gallery.ts` | Gallery images and captions |

### Key configuration fields

- **Online ordering link** → `restaurant.links.orderOnline`
- **External reviews link** → `restaurant.links.reviewsExternal`
- **Google Maps embed / directions** → `restaurant.links.mapsEmbed` / `restaurant.links.mapsDirections`
- **Social media profiles** → `restaurant.social` (leave `''` to hide a platform)
- **Reservation delivery** → `restaurant.reservation.mode`:
  - `'whatsapp'` (default) — opens a pre-filled WhatsApp message to the restaurant
  - `'tel'` — opens the phone dialler
  - `'mailto'` — opens the email client
  - `'none'` — shows a "we will confirm" notice only
  - `'endpoint'` — POSTs the form to `restaurant.reservation.endpoint` (your backend API)

## SEO & Performance

- Semantic HTML with a single `h1`, Open Graph + Twitter metadata, and `Restaurant` structured data (JSON-LD) in `index.html`
- Lazy-loaded images, font `display=swap`, no heavy dependencies, `prefers-reduced-motion` respected
- The `geo` coordinates and `image` fields in the JSON-LD are blank placeholders — fill them in once the restaurant provides them

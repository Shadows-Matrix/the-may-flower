/**
 * ============================================================
 * GALLERY DATA
 * ------------------------------------------------------------
 * To use The Mayflower's real photographs, drop the files into
 * /public/images/ and update the `src` paths and captions below.
 * Supported categories: Food, Restaurant, Dining, Desserts,
 * Coffee, Interior, Family Dining.
 * ============================================================
 */

export type GalleryCategory = {
  id: string
  label: string
}

export type GalleryImage = {
  src: string
  alt: string
  category: GalleryCategory['id']
  /** Tall images render taller in the masonry grid. */
  tall?: boolean
}

export const galleryCategories: GalleryCategory[] = [
  { id: 'all', label: 'All' },
  { id: 'food', label: 'Food' },
  { id: 'restaurant', label: 'Restaurant' },
  { id: 'dining', label: 'Dining' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'interior', label: 'Interior' },
  { id: 'family', label: 'Family Dining' },
]

export const galleryImages: GalleryImage[] = [
  { src: '/images/gallery-01.jpg', alt: 'Plated gourmet dish at The Mayflower', category: 'food', tall: true },
  { src: '/images/gallery-02.jpg', alt: 'Warm restaurant dining room', category: 'interior' },
  { src: '/images/gallery-03.jpg', alt: 'Fresh breakfast spread', category: 'food' },
  { src: '/images/gallery-04.jpg', alt: 'Elegant restaurant table setting', category: 'dining' },
  { src: '/images/gallery-05.jpg', alt: 'Artfully plated dessert', category: 'desserts', tall: true },
  { src: '/images/gallery-06.jpg', alt: 'Cozy coffee bar corner', category: 'coffee' },
  { src: '/images/gallery-07.jpg', alt: 'Family sharing a meal together', category: 'family', tall: true },
  { src: '/images/gallery-08.jpg', alt: 'Intimate restaurant seating area', category: 'restaurant' },
  { src: '/images/gallery-09.jpg', alt: 'Crusty wood-fired pizza', category: 'food' },
  { src: '/images/gallery-10.jpg', alt: 'Pour-over coffee being prepared', category: 'coffee' },
  { src: '/images/gallery-11.jpg', alt: 'Seasonal fruit dessert plate', category: 'desserts' },
  { src: '/images/gallery-12.jpg', alt: 'Restaurant exterior and entrance', category: 'restaurant', tall: true },
]

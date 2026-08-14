/**
 * ============================================================
 * THE MAYFLOWER — RESTAURANT CONFIGURATION
 * ------------------------------------------------------------
 * Edit everything about the restaurant from this single file:
 * contact details, links, hours, menu, images, services and
 * social media. Images live in /public/images.
 * ============================================================
 */

export const restaurant = {
  name: 'The Mayflower',
  tagline: 'Good food. Great moments. Memorable dining.',
  heroHeading: 'A Taste Worth Remembering',
  heroSubheading:
    'Welcome to The Mayflower — where great food, warm hospitality and memorable dining come together in the heart of Anna Nagar, Chennai.',
  rating: 4.2,
  ratingLabel: '4.2 / 5',
  reviews: '869+ Reviews',
  priceRange: '₹400 – ₹1,600',
  pricePerPerson: '₹400–₹1,600 per person',

  address: {
    lines: [
      'Block J, J, 9, 6th Ave,',
      'J Block, Anna Nagar East,',
      'Chennai, Tamil Nadu 600102',
    ],
    full: 'Block J, J, 9, 6th Ave, J Block, Anna Nagar East, Chennai, Tamil Nadu 600102',
    city: 'Chennai',
    state: 'Tamil Nadu',
    postalCode: '600102',
    plusCode: '36R9+RP Chennai, Tamil Nadu',
  },

  phone: {
    display: '098407 37025',
    tel: 'tel:+919840737025',
    wa: 'https://wa.me/919840737025',
  },

  hours: {
    display: 'Open until approximately 11:00 PM',
    short: 'Open until 11:00 PM',
    structured: '00:00–23:00',
  },

  links: {
    /* Replace with real destination URLs when available.
       Leave '' to hide the corresponding button. */
    orderOnline: '',
    mapsDirections: 'https://www.google.com/maps/search/?api=1&query=The+Mayflower+Anna+Nagar+East+Chennai',
    mapsEmbed: 'https://www.google.com/maps?q=The%20Mayflower%2C%20Block%20J%2C%20J%2C%209%2C%206th%20Ave%2C%20J%20Block%2C%20Anna%20Nagar%20East%2C%20Chennai%2C%20Tamil%20Nadu%20600102&output=embed',
    reviewsExternal: '',
    reviewsLabel: 'See What Our Guests Say',
  },

  /* Reservation form — choose how the form is delivered.
     mode: 'whatsapp'  -> opens a WhatsApp message with the request
           'tel'       -> opens the phone dialler
           'mailto'    -> opens the email client
           'none'      -> shows "we will confirm" notice (form sends nowhere)
     You can also point this at a real backend URL by setting
     endpoint to your API route and mode to 'endpoint'. */
  reservation: {
    mode: 'whatsapp' as 'whatsapp' | 'tel' | 'mailto' | 'none' | 'endpoint',
    endpoint: '',
    email: '',
    notice:
      'Once you submit, The Mayflower will contact you to confirm your reservation. Requests are not confirmed automatically.',
  },

  facilities: {
    dineIn: true,
    takeaway: true,
    kerbsidePickup: true,
    noContactDelivery: true,
    delivery: true,
    onSiteServices: true,
  },

  social: {
    /* Keep '' to hide a platform. Add full profile URLs when known. */
    facebook: '',
    instagram: '',
    twitter: '',
    youtube: '',
  },

  seo: {
    title: 'The Mayflower | Restaurant in Anna Nagar, Chennai',
    description:
      'The Mayflower is a cozy and trendy restaurant in Anna Nagar, Chennai offering breakfast, brunch, lunch, dinner, coffee, desserts, vegetarian and vegan options, family dining and reservations.',
    ogImage: '/images/gallery-06.jpg',
  },
}

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

export type Feature = {
  title: string
  description: string
  icon: string
}

export const features: Feature[] = [
  {
    title: 'Great Coffee',
    description: 'Freshly prepared coffee for relaxed mornings and casual meetups.',
    icon: 'coffee',
  },
  {
    title: 'Great Desserts',
    description: 'End your meal with something memorable.',
    icon: 'cake',
  },
  {
    title: 'Family Friendly',
    description: 'Comfortable dining for families and children.',
    icon: 'family',
  },
  {
    title: 'Private Dining',
    description: 'A suitable setting for special gatherings and group dining.',
    icon: 'private',
  },
  {
    title: 'Late-Night Food',
    description: 'Enjoy food later into the evening.',
    icon: 'moon',
  },
  {
    title: 'Vegan & Vegetarian Options',
    description: 'A variety of choices for different dietary preferences.',
    icon: 'leaf',
  },
]

export type Experience = {
  title: string
  description: string
  icon: string
}

export const experiences: Experience[] = [
  {
    title: 'Family Dining',
    description: 'Comfortable environment for families and children.',
    icon: 'family',
  },
  {
    title: 'Group Dining',
    description: 'Ideal for friends, gatherings and celebrations.',
    icon: 'group',
  },
  {
    title: 'Solo Dining',
    description: 'A relaxed environment for enjoying a meal alone.',
    icon: 'solo',
  },
  {
    title: 'Lunch',
    description: 'A comfortable destination for midday dining.',
    icon: 'lunch',
  },
  {
    title: 'Dinner',
    description: 'A warm evening dining experience.',
    icon: 'dinner',
  },
  {
    title: 'Private Dining',
    description: 'A more intimate setting for special occasions.',
    icon: 'private',
  },
]

export type Service = {
  title: string
  description: string
  icon: string
}

export const services: Service[] = [
  {
    title: 'Dine-in',
    description: 'Sit back and enjoy the full experience at the restaurant.',
    icon: 'dinein',
  },
  {
    title: 'Takeaway',
    description: 'Pick up your order ready to go.',
    icon: 'takeaway',
  },
  {
    title: 'Kerbside Pickup',
    description: 'Collect your order without leaving your car.',
    icon: 'kerbside',
  },
  {
    title: 'No-contact Delivery',
    description: 'Safe, hands-free delivery to your door.',
    icon: 'nodelivery',
  },
  {
    title: 'Delivery',
    description: 'Your favourites delivered straight to you.',
    icon: 'delivery',
  },
  {
    title: 'On-site Services',
    description: 'Services available at the venue itself.',
    icon: 'onsite',
  },
]

export type Offering = {
  title: string
  description: string
  icon: string
}

export const offerings: Offering[] = [
  {
    title: 'Coffee',
    description: 'Freshly brewed coffee for relaxed mornings.',
    icon: 'coffee',
  },
  {
    title: 'Halal Food',
    description: 'Halal food options available.',
    icon: 'halal',
  },
  {
    title: 'Late-night Food',
    description: 'Dining options available into the evening.',
    icon: 'moon',
  },
  {
    title: 'Organic Dishes',
    description: 'Organic dish choices on the menu.',
    icon: 'organic',
  },
  {
    title: 'Private Dining Room',
    description: 'A private room for special gatherings.',
    icon: 'private',
  },
  {
    title: 'Quick Bites',
    description: 'Fast, satisfying bites for busy days.',
    icon: 'quick',
  },
  {
    title: 'Small Plates',
    description: 'Shareable plates made for grazing.',
    icon: 'smallplates',
  },
  {
    title: 'Vegan Options',
    description: 'Thoughtful vegan-friendly choices.',
    icon: 'vegan',
  },
  {
    title: 'Vegetarian Options',
    description: 'Plenty of vegetarian-friendly choices.',
    icon: 'vegetarian',
  },
]

export const familyHighlights = [
  'Good for kids',
  'Children\'s menu',
  'High chairs available',
  'Changing tables',
  'Family-friendly environment',
]

export type Amenity = { title: string; icon: string }

export const amenities: Amenity[] = [
  { title: 'Free Wi-Fi', icon: 'wifi' },
  { title: 'Wi-Fi', icon: 'wifi' },
  { title: 'Restrooms', icon: 'restroom' },
  { title: 'Gender-neutral toilets', icon: 'toilet' },
  { title: 'Comfortable seating', icon: 'seat' },
  { title: 'Free parking lot', icon: 'parking' },
  { title: 'Free street parking', icon: 'street' },
  { title: 'Plenty of parking', icon: 'parking' },
]

export const reviewCategories = [
  { label: 'Food', value: 4.3 },
  { label: 'Ambience', value: 4.1 },
  { label: 'Service', value: 4.0 },
  { label: 'Family Friendly', value: 4.4 },
  { label: 'Coffee & Desserts', value: 4.2 },
]

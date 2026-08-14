import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Features } from './components/sections/Features'
import { MenuSection } from './components/sections/MenuSection'
import { Experiences } from './components/sections/Experiences'
import { Services } from './components/sections/Services'
import { Offerings } from './components/sections/Offerings'
import { FamilySection } from './components/sections/FamilySection'
import { Amenities } from './components/sections/Amenities'
import { GallerySection } from './components/sections/GallerySection'
import { ReviewsSection } from './components/sections/ReviewsSection'
import { ReservationSection } from './components/sections/ReservationSection'
import { OrderOnline } from './components/sections/OrderOnline'
import { LocationSection } from './components/sections/LocationSection'
import { ContactSection } from './components/sections/ContactSection'

export default function App() {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-gold-500 focus:px-5 focus:py-2 focus:font-medium focus:text-charcoal-950"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <MenuSection />
        <Experiences />
        <Services />
        <Offerings />
        <FamilySection />
        <Amenities />
        <GallerySection />
        <ReviewsSection />
        <ReservationSection />
        <OrderOnline />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

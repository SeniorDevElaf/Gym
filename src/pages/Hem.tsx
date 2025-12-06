import HeroSection from '@/components/sections/HeroSection'
import PricingCard from '@/components/sections/PricingCard'
import ImageGallery from '@/components/sections/ImageGallery'
import AnimatedSection from '@/components/common/AnimatedSection'
import { pricingData } from '@/data/pricing'
import { MapPin } from 'lucide-react'

const gymImages = [
  '/images/Pic1.jpg',
  '/images/pic2.jpg',
  '/images/pic3.jpg',
]

export default function Hem() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection
        title="GYM & MOTION - Träning för alla!"
        subtitle="Öppet dygnet runt för din bekvämlighet"
        backgroundImage="/images/Pic1.jpg"
        showPricing
        priceText="Endast 339kr/mån"
        ctaText="Bli medlem"
        ctaLink="/gymkort"
        height="full"
      />

      {/* Address Section */}
      <section className="py-8 bg-surface">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <AnimatedSection>
            <div className="flex items-center justify-center gap-2 text-gray-300">
              <MapPin className="w-5 h-5 text-primary" />
              <span>Stationsvägen 8, 74434 Morgongåva</span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Våra <span className="text-primary">Priser</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Välj det medlemskap som passar dig bäst. Alla priser inkluderar tillgång till hela gymmet dygnet runt.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pricingData.map((tier, index) => (
              <PricingCard key={tier.id} tier={tier} index={index} />
            ))}
          </div>

          <AnimatedSection delay={0.4} className="text-center mt-8">
            <p className="text-sm text-gray-500">
              * Obs! Köper du gymkort för kortare tid än 6 månader, men vill fortsätta, så gäller priserna
              här. Tänk på att det är billigare att köpa längre tid från början!
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Vår <span className="text-primary">Lokal</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              För att underlätta er träning så håller vi gymmet öppet dygnet runt.
            </p>
          </AnimatedSection>

          <ImageGallery images={gymImages} />
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection className="text-center mb-8">
            <h3 className="text-xl font-semibold text-gray-400 mb-8">Våra Partners</h3>
            <div className="flex flex-wrap justify-center items-center gap-12">
              <div className="bg-white rounded-lg p-4 px-8">
                <span className="text-2xl font-bold text-blue-600">ePassi</span>
              </div>
              <div className="bg-white rounded-lg p-4 px-8">
                <span className="text-xl font-bold text-red-600">TRYGG HANSA</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

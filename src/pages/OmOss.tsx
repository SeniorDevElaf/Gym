import HeroSection from '@/components/sections/HeroSection'
import AnimatedSection from '@/components/common/AnimatedSection'
import ImageGallery from '@/components/sections/ImageGallery'
import { Card, CardContent } from '@/components/ui/card'
import { Clock, Thermometer, Coffee, Dumbbell, Users } from 'lucide-react'

const features = [
  { icon: Clock, title: 'Öppet 24/7', description: 'Träna när det passar dig, dygnet runt' },
  { icon: Thermometer, title: 'Klimatanläggning', description: 'Behaglig temperatur året runt' },
  { icon: Coffee, title: 'Varuautomat', description: 'Dryck och kosttillskott tillgängligt' },
  { icon: Dumbbell, title: 'Komplett utrustning', description: 'Maskiner, fria vikter och kondition' },
]

const gymImages = ['/images/pic2.jpg', '/images/pic3.jpg']

export default function OmOss() {
  return (
    <div className="min-h-screen">
      <HeroSection
        title="Om Oss"
        subtitle="Active Morgongåva - Din lokala gym"
        backgroundImage="/images/pic3.jpg"
        height="medium"
      />

      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          {/* About Section */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <AnimatedSection>
              <h2 className="text-3xl font-bold mb-6">
                <span className="text-primary">Active</span> Morgongåva
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  Gymmet har maskiner för helkroppsträning samt konditionsdel med löpband, 
                  crosstrainer, cykel och roddmaskin.
                </p>
                <p>
                  Det finns även gott om fria vikter för dig som vill träna lite mer avancerat. 
                  Lokalen är utrustad med klimatanläggning och varuautomat med dryck och kosttillskott.
                </p>
                <p>
                  I januari 2019 bytte gymmet ägare och ägs idag av oss, Sanna och Mathias. 
                  Vi är mycket måna om att våra kunder ska trivas och tycka om att träna hos oss.
                </p>
                <p>
                  Därför vill vi gärna höra era åsikter och ta del av era tankar och idéer. Har du ett 
                  förslag på förbättring eller önskemål om hur vi kan göra er träning ännu bättre? 
                  Skicka gärna ett mail till oss.
                </p>
                <p className="text-primary font-semibold">
                  Sommaren 2021 så flyttade vi till en ny större lokal. Vi hoppas att ni kommer att 
                  få många givande timmar i vårt gym!
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <ImageGallery images={gymImages} />
            </AnimatedSection>
          </div>

          {/* Features Grid */}
          <AnimatedSection className="mb-16">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Vad vi <span className="text-primary">erbjuder</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center">
                  <CardContent className="p-6">
                    <feature.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-400">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </AnimatedSection>

          {/* Owners Section */}
          <AnimatedSection>
            <Card className="bg-surface-light border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <Users className="w-10 h-10 text-primary" />
                  <h2 className="text-2xl font-bold">Ägare sedan 2019</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-2">Sanna</h3>
                    <p className="text-gray-300">
                      Ansvarar för gymfrågor och ser till att allt fungerar som det ska i lokalen. 
                      Kontakta Sanna för frågor om träning och utrustning.
                    </p>
                    <p className="text-gray-400 mt-2">Tel: 076-9493456</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-2">Mathias</h3>
                    <p className="text-gray-300">
                      Ansvarar för ekonomi och gymkort. Kontakta Mathias för frågor om 
                      medlemskap, betalningar och fakturor.
                    </p>
                    <p className="text-gray-400 mt-2">Tel: 070-7585905</p>
                  </div>
                </div>
                <p className="text-center text-gray-400 mt-8 text-lg">
                  Mvh Sanna & Mathias
                </p>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

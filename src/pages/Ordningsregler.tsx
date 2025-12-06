import HeroSection from '@/components/sections/HeroSection'
import AnimatedSection from '@/components/common/AnimatedSection'
import RuleCard from '@/components/sections/RuleCard'
import { Card, CardContent } from '@/components/ui/card'
import { gymRules, ruleConsequences } from '@/data/gymRules'
import { AlertTriangle } from 'lucide-react'

export default function Ordningsregler() {
  return (
    <div className="min-h-screen">
      <HeroSection
        title="Ordningsregler"
        subtitle="För allas trivsel och säkerhet"
        backgroundImage="/images/Pic1.jpg"
        height="medium"
      />

      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          {/* Age Requirement Highlight */}
          <AnimatedSection className="mb-12">
            <Card className="bg-primary/10 border-primary/30">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="text-4xl">🎂</div>
                <div>
                  <h3 className="text-xl font-bold text-primary">Åldersgräns: 16 år</h3>
                  <p className="text-gray-300">Åldersgräns för att vistas på gymmet är 16 år</p>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Rules Grid */}
          <AnimatedSection className="mb-12">
            <h2 className="text-2xl font-bold mb-6">
              Alla <span className="text-primary">Regler</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {gymRules.map((rule, index) => (
                <RuleCard key={rule.id} rule={rule} index={index} />
              ))}
            </div>
          </AnimatedSection>

          {/* Consequences Section */}
          <AnimatedSection>
            <Card className="bg-red-500/10 border-red-500/30">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <AlertTriangle className="w-8 h-8 text-red-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-red-400 mb-2">Konsekvenser vid regelbrott</h3>
                    <p className="text-gray-300">{ruleConsequences}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

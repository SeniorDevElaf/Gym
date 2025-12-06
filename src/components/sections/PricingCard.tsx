import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Star } from 'lucide-react'
import type { PricingTier } from '@/data/pricing'

interface PricingCardProps {
  tier: PricingTier
  index?: number
}

export default function PricingCard({ tier, index = 0 }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card
        className={`relative overflow-hidden ${
          tier.popular
            ? 'border-primary shadow-lg shadow-primary/20 scale-105'
            : ''
        }`}
      >
        {tier.popular && (
          <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg flex items-center gap-1">
            <Star className="w-3 h-3" />
            Populär
          </div>
        )}
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-xl">{tier.duration}</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div>
            <p className="text-sm text-gray-400 mb-1">Ordinarie (från 18 år)</p>
            <p className="text-2xl font-bold text-primary">{tier.regularPrice}</p>
          </div>
          <div className="border-t border-surface-light pt-4">
            <p className="text-sm text-gray-400 mb-1">Pensionär/Ungdom</p>
            <p className="text-xl font-semibold text-gray-200">{tier.youthPrice}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

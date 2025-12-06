import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import type { GymRule } from '@/data/gymRules'

interface RuleCardProps {
  rule: GymRule
  index?: number
}

export default function RuleCard({ rule, index = 0 }: RuleCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Card className="h-full">
        <CardContent className="p-5 flex gap-4">
          <div className="text-3xl flex-shrink-0">{rule.icon}</div>
          <div>
            <h3 className="font-semibold text-primary mb-1">{rule.title}</h3>
            <p className="text-sm text-gray-300">{rule.description}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export interface PricingTier {
  id: string
  duration: string
  regularPrice: string
  youthPrice: string
  popular?: boolean
}

export const pricingData: PricingTier[] = [
  { id: '12-manader', duration: '12 månader', regularPrice: '4500kr', youthPrice: '3500kr' },
  { id: '6-manader', duration: '6 månader', regularPrice: '3000kr', youthPrice: '2700kr' },
  { id: '3-manader', duration: '3 månader', regularPrice: '1650kr', youthPrice: '1500kr' },
  { id: '1-manad', duration: '1 månad', regularPrice: '595kr', youthPrice: '495kr' },
  { id: '7-dagar', duration: '7 dagar', regularPrice: '250kr', youthPrice: '250kr' },
  { id: 'autogiro', duration: 'Autogiro', regularPrice: '339kr/mån', youthPrice: '299kr/mån', popular: true },
]

export type MembershipType = 
  | '7-dagar'
  | '1-manad'
  | '2-manader'
  | '3-manader'
  | '6-manader'
  | '12-manader'
  | 'autogiro'
  | 'epassi'

import { useState } from 'react'
import HeroSection from '@/components/sections/HeroSection'
import AnimatedSection from '@/components/common/AnimatedSection'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle } from 'lucide-react'
import { useFormValidation, type FieldConfig } from '@/hooks/useFormValidation'
import { emailPattern, phonePattern, postalCodePattern, validationMessages } from '@/utils/validation'
import { pricingData } from '@/data/pricing'

const fieldConfigs: FieldConfig[] = [
  { name: 'name', rules: [{ required: true, message: validationMessages.required }] },
  { name: 'address', rules: [{ required: true, message: validationMessages.required }] },
  { name: 'postalCode', rules: [
    { required: true, message: validationMessages.required },
    { pattern: postalCodePattern, message: validationMessages.postalCode }
  ]},
  { name: 'email', rules: [
    { required: true, message: validationMessages.required },
    { pattern: emailPattern, message: validationMessages.email }
  ]},
  { name: 'phone', rules: [
    { required: true, message: validationMessages.required },
    { pattern: phonePattern, message: validationMessages.phone }
  ]},
  { name: 'personalNumber', rules: [{ required: true, message: validationMessages.required }] },
]

const initialValues = {
  name: '',
  address: '',
  postalCode: '',
  email: '',
  phone: '',
  personalNumber: '',
  message: '',
}

const membershipOptions = [
  { id: '7-dagar', label: '7 dagar' },
  { id: '1-manad', label: '1 Månad' },
  { id: '2-manader', label: '2 Månader' },
  { id: '3-manader', label: '3 Månader' },
  { id: '6-manader', label: '6 Månader' },
  { id: '12-manader', label: '12 Månader' },
  { id: 'autogiro', label: 'Autogiro' },
  { id: 'epassi', label: 'Köp via Epassi' },
]

export default function Gymkort() {
  const [selectedMembership, setSelectedMembership] = useState('')
  const { values, errors, isSubmitting, isSuccess, handleChange, handleSubmit } = useFormValidation(
    initialValues,
    fieldConfigs
  )

  const selectedPrice = pricingData.find(p => p.id === selectedMembership)

  const onSubmit = async () => {
    if (!selectedMembership) return
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('Form submitted:', { ...values, membership: selectedMembership })
  }

  return (
    <div className="min-h-screen">
      <HeroSection
        title="Beställ Gymkort"
        subtitle="Välj det medlemskap som passar dig"
        backgroundImage="/images/pic2.jpg"
        height="medium"
      />

      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2">
              <AnimatedSection>
                {isSuccess ? (
                  <Card className="text-center py-12">
                    <CardContent>
                      <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                      <h3 className="text-2xl font-bold mb-2">Tack för din beställning!</h3>
                      <p className="text-gray-400">Du kommer få ett mail med en bekräftelse samt en faktura på din beställning.</p>
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardHeader>
                      <CardTitle>Beställ Gymkort</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={(e) => { e.preventDefault(); handleSubmit(onSubmit) }} className="space-y-4">
                        <Input
                          placeholder="Namn *"
                          value={values.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          error={errors.name}
                        />
                        <Input
                          placeholder="Adress *"
                          value={values.address}
                          onChange={(e) => handleChange('address', e.target.value)}
                          error={errors.address}
                        />
                        <Input
                          placeholder="Postnummer, Ort *"
                          value={values.postalCode}
                          onChange={(e) => handleChange('postalCode', e.target.value)}
                          error={errors.postalCode}
                        />
                        <Input
                          type="email"
                          placeholder="Email *"
                          value={values.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          error={errors.email}
                        />
                        <Input
                          placeholder="Telefon *"
                          value={values.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          error={errors.phone}
                        />
                        <Input
                          placeholder="Personnummer *"
                          value={values.personalNumber}
                          onChange={(e) => handleChange('personalNumber', e.target.value)}
                          error={errors.personalNumber}
                        />

                        {/* Membership Selection */}
                        <div className="space-y-2">
                          <label className="text-sm text-gray-400">Gymkortets giltighetstid *</label>
                          <div className="grid grid-cols-2 gap-2">
                            {membershipOptions.map((option) => (
                              <label
                                key={option.id}
                                className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all ${
                                  selectedMembership === option.id
                                    ? 'border-primary bg-primary/10'
                                    : 'border-surface-light hover:border-primary/50'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="membership"
                                  value={option.id}
                                  checked={selectedMembership === option.id}
                                  onChange={(e) => setSelectedMembership(e.target.value)}
                                  className="accent-primary"
                                />
                                <span className="text-sm">{option.label}</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        {selectedPrice && (
                          <div className="p-4 bg-primary/10 rounded-lg border border-primary/30">
                            <p className="text-sm text-gray-400">Valt pris:</p>
                            <p className="text-xl font-bold text-primary">{selectedPrice.regularPrice}</p>
                            <p className="text-sm text-gray-400">Pensionär/Ungdom: {selectedPrice.youthPrice}</p>
                          </div>
                        )}

                        <Textarea
                          placeholder="Meddelande"
                          value={values.message}
                          onChange={(e) => handleChange('message', e.target.value)}
                        />

                        <Button
                          type="submit"
                          className="w-full"
                          disabled={isSubmitting || !selectedMembership}
                        >
                          {isSubmitting ? 'Skickar...' : 'Skicka'}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                )}
              </AnimatedSection>
            </div>

            {/* Info Sidebar */}
            <div className="space-y-6">
              <AnimatedSection delay={0.2}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Här beställer du ditt gymkort</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-gray-300 space-y-4">
                    <p>Vid beställning av alla typer av gymkort så kommer du få ett mail med en bekräftelse samt en faktura på din beställning.</p>
                    <p>Du som beställer kvitto för friskvård och att ditt personnummer ska stå med på fakturan, säg till om det vid beställning så slipper vi massa problem. :)</p>
                    <p>Om du ser fältet ett mail inom 1-2 dagar så kolla först skräppost annars kontakta du oss igen.</p>
                  </CardContent>
                </Card>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Har du friskvårdskuponger du vill använda?</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-gray-300 space-y-4">
                    <p>Vi är anslutna till Epassi.</p>
                    <p>När du gjort ditt köp hos Epassi så fyll bara i vårt formulär och skriv friskvård i meddelande fältet.</p>
                    <p>Om du har problem med att göra ditt köp hos epassi så säg till så hjälper vi dig.</p>
                  </CardContent>
                </Card>
              </AnimatedSection>

              <AnimatedSection delay={0.4}>
                <div className="p-4 bg-surface rounded-lg border border-surface-light">
                  <p className="text-sm text-gray-400">
                    Observera att vid beställning på denna sida gäller betalning via faktura. Tecknande av autogirobetalning gör du under fliken "Autogiro" högst upp i menyn.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

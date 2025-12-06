import { useState } from 'react'
import HeroSection from '@/components/sections/HeroSection'
import AnimatedSection from '@/components/common/AnimatedSection'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle } from 'lucide-react'
import { useFormValidation, type FieldConfig } from '@/hooks/useFormValidation'
import { emailPattern, phonePattern, validationMessages } from '@/utils/validation'

const fieldConfigs: FieldConfig[] = [
  { name: 'name', rules: [{ required: true, message: validationMessages.required }] },
  { name: 'address', rules: [{ required: true, message: validationMessages.required }] },
  { name: 'phone', rules: [
    { required: true, message: validationMessages.required },
    { pattern: phonePattern, message: validationMessages.phone }
  ]},
  { name: 'email', rules: [
    { required: true, message: validationMessages.required },
    { pattern: emailPattern, message: validationMessages.email }
  ]},
  { name: 'personalNumber', rules: [{ required: true, message: validationMessages.required }] },
]

const initialValues = {
  name: '',
  address: '',
  phone: '',
  email: '',
  personalNumber: '',
  gymCardNumber: '',
  message: '',
}

export default function Autogiro() {
  const [acceptTerms, setAcceptTerms] = useState(false)
  const { values, errors, isSubmitting, isSuccess, handleChange, handleSubmit } = useFormValidation(
    initialValues,
    fieldConfigs
  )

  const onSubmit = async () => {
    if (!acceptTerms) return
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('Form submitted:', values)
  }

  return (
    <div className="min-h-screen">
      <HeroSection
        title="Autogiro"
        subtitle="Enkel och smidig betalning varje månad"
        backgroundImage="/images/Pic1.jpg"
        height="medium"
      />

      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Info Section */}
            <AnimatedSection>
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-4">
                    Vi erbjuder <span className="text-primary">Autogirobetalning</span>
                  </h2>
                  <div className="space-y-2 text-gray-300">
                    <p className="text-xl font-semibold text-primary">339kr/månad för ordinarie</p>
                    <p className="text-lg">299kr/mån för ungdom och pensionär</p>
                  </div>
                </div>

                <p className="text-gray-400">
                  Varje månad drar vi pengarna direkt från ditt konto så du slipper tänka på betalning och träning.
                  Har du ett gymkort redan tidigare kan du också byta till autogiro genom att skicka ett nytt och
                  betala autogiften på 100kr genom swish. En månadsavgift på 50kr kommer då att läggas på
                  månadskostnaden vid första dragningen.
                </p>

                <Card className="bg-surface-light border-primary/30">
                  <CardHeader>
                    <CardTitle className="text-lg">För att teckna autogirobetalning behöver du:</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-3">
                      <span className="text-primary font-bold">1.</span>
                      <p className="text-gray-300">Logga in på din internetbank. Leta rätt på fliken för anmälan autogiro. Sök efter "Active Morgongåva" och anmäl dig där. Som betalarnummer anger du ditt personnummer.</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-primary font-bold">2.</span>
                      <p className="text-gray-300">Fyll i dina uppgifter och elektroniskt underteckna vårt avtal nedan.</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>

            {/* Form Section */}
            <AnimatedSection delay={0.2}>
              {isSuccess ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-2">Tack för din anmälan!</h3>
                    <p className="text-gray-400">Vi återkommer till dig inom kort.</p>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>Anmälan till Autogiro</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={(e) => { e.preventDefault(); handleSubmit(onSubmit) }} className="space-y-4">
                      <div className="flex items-center gap-2 mb-4">
                        <input
                          type="checkbox"
                          id="terms"
                          checked={acceptTerms}
                          onChange={(e) => setAcceptTerms(e.target.checked)}
                          className="w-4 h-4 accent-primary"
                        />
                        <label htmlFor="terms" className="text-sm text-gray-300">
                          Jag har gjort en autogiroanmälan till Active Morgongåva i min internetbank *
                        </label>
                      </div>

                      <Input
                        placeholder="Namn och folkbokförd adress *"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        error={errors.name}
                      />
                      <Input
                        placeholder="Telefonnummer *"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        error={errors.phone}
                      />
                      <Input
                        placeholder="Kortnummer (i annan blankett om du inte har något gymkort)"
                        value={values.gymCardNumber}
                        onChange={(e) => handleChange('gymCardNumber', e.target.value)}
                      />
                      <Input
                        type="email"
                        placeholder="E-post *"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        error={errors.email}
                      />
                      <Textarea
                        placeholder="Meddelande (fyll inte i personnummer, ange detta ovan)"
                        value={values.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                      />

                      <Button
                        type="submit"
                        className="w-full"
                        disabled={isSubmitting || !acceptTerms}
                      >
                        {isSubmitting ? 'Skickar...' : 'Skicka'}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </AnimatedSection>
          </div>

          {/* Terms Accordion */}
          <AnimatedSection delay={0.3} className="mt-12">
            <Accordion type="single" collapsible className="bg-surface rounded-xl p-4">
              <AccordionItem value="terms">
                <AccordionTrigger className="text-lg font-semibold">
                  Villkor för autogirobetalning
                </AccordionTrigger>
                <AccordionContent className="space-y-4">
                  <p>* Varje månad drar pengarna automatiskt från ditt angivna konto till bankgiro 363-6454.</p>
                  <p>* Du är skyldig att se till att ditt konto innehåller tillräckligt med pengar på ditt angivna konto för att dragningen ska kunna genomföras utan problem. Om det inte finns pengar på kontot vid dragning så får du faktura istället och vi tar ut en fakturaavgift.</p>
                  <p>* Autogiroavtalet förutsätter inte detta att du vill mäta något ditt avtal. Med skickas till medlemsregistret och du får ett bekräftelsemail med att vi mottagit din uppgifning. För du inget bekräftelsemail måste du höra av dig igen, annars är det uppsägningen inte.</p>
                  <p>* Du kan fyra månaders uppsägningstid på ditt avtal, vilket innebär att vi kommer att dra ytterligare fyra månadsavgifter från ditt konto är avslutat. Detta gäller varken vilken dag i månaden uppsägningen sker.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

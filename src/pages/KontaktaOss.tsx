import HeroSection from '@/components/sections/HeroSection'
import AnimatedSection from '@/components/common/AnimatedSection'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail, Phone, MapPin, CheckCircle } from 'lucide-react'
import { useFormValidation, type FieldConfig } from '@/hooks/useFormValidation'
import { emailPattern, validationMessages } from '@/utils/validation'

const fieldConfigs: FieldConfig[] = [
  { name: 'name', rules: [{ required: true, message: validationMessages.required }] },
  { name: 'email', rules: [
    { required: true, message: validationMessages.required },
    { pattern: emailPattern, message: validationMessages.email }
  ]},
  { name: 'subject', rules: [{ required: true, message: validationMessages.required }] },
  { name: 'message', rules: [
    { required: true, message: validationMessages.required },
    { minLength: 10, message: validationMessages.minLength(10) }
  ]},
]

const initialValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export default function KontaktaOss() {
  const { values, errors, isSubmitting, isSuccess, handleChange, handleSubmit } = useFormValidation(
    initialValues,
    fieldConfigs
  )

  const onSubmit = async () => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('Contact form submitted:', values)
  }

  return (
    <div className="min-h-screen">
      <HeroSection
        title="Kontakta Oss"
        subtitle="Vi finns här för att hjälpa dig"
        backgroundImage="/images/Pic1.jpg"
        height="medium"
      />

      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <AnimatedSection>
              {isSuccess ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-2">Tack för ditt meddelande!</h3>
                    <p className="text-gray-400">Vi återkommer till dig så snart vi kan.</p>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>Skicka ett meddelande</CardTitle>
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
                        type="email"
                        placeholder="Email *"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        error={errors.email}
                      />
                      <Input
                        placeholder="Ämne *"
                        value={values.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        error={errors.subject}
                      />
                      <Textarea
                        placeholder="Meddelande *"
                        value={values.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        error={errors.message}
                        className="min-h-[150px]"
                      />
                      <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? 'Skickar...' : 'Skicka'}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </AnimatedSection>

            {/* Contact Info */}
            <div className="space-y-6">
              <AnimatedSection delay={0.1}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Mail className="w-6 h-6 text-primary" />
                      E-post
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <a 
                      href="mailto:info@activemorgongava.se" 
                      className="text-primary hover:underline"
                    >
                      info@activemorgongava.se
                    </a>
                  </CardContent>
                </Card>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Phone className="w-6 h-6 text-primary" />
                      Telefon
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-400">Ekonomi, Gymkort</p>
                      <p className="font-semibold">Mathias: 070-7585905</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Gymfrågor</p>
                      <p className="font-semibold">Sanna: 076-9493456</p>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <MapPin className="w-6 h-6 text-primary" />
                      Adress
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Stationsvägen 8</p>
                    <p>74434 Morgongåva</p>
                  </CardContent>
                </Card>
              </AnimatedSection>

              <AnimatedSection delay={0.4}>
                <div className="p-4 bg-surface rounded-lg border border-surface-light">
                  <p className="text-sm text-gray-400">
                    Vi behandlar och svarar på alla ärenden och beställningar av gymkort så snart vi kan.
                  </p>
                  <p className="text-sm text-gray-400 mt-2">
                    Lättast att nå oss är via mail eller sms.
                  </p>
                  <p className="text-sm text-gray-400 mt-2">
                    Vid brådskande eller akuta ärenden - ring, skicka ett sms om du inte når oss!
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

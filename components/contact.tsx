import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatPhone, mapsEmbedSrc, mapsHref, telHref, viberHref, whatsappHref } from "@/lib/contact"
import { describeOpeningHours } from "@/lib/opening-hours"
import type { ShopSettings } from "@/sanity/lib/content"

export default function Contact({ settings }: { settings: ShopSettings }) {
  const { name, phone, email, address, location } = settings
  const hours = describeOpeningHours(settings.openingHours ?? [])

  return (
    <section id="kontakt" className="py-12 bg-white scroll-mt-4">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">Kontaktirajte nas</h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="lg" asChild>
                <a href={telHref(phone)}>
                  <Phone className="mr-2 h-4 w-4" />
                  Pozovite
                </a>
              </Button>
              {settings.viber && (
                <Button size="lg" variant="outline" asChild>
                  <a href={viberHref(phone)}>
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Viber
                  </a>
                </Button>
              )}
              {settings.whatsapp && (
                <Button size="lg" variant="outline" asChild>
                  <a href={whatsappHref(phone)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp
                  </a>
                </Button>
              )}
            </div>

            {address && (
              <div className="flex items-start space-x-4">
                <MapPin className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-medium text-lg">Adresa</h3>
                  <p className="text-gray-700">
                    {address.street}, {[address.postalCode, address.city].filter(Boolean).join(" ")}
                    {address.district && `, ${address.district}`}
                  </p>
                  {location && (
                    <a href={mapsHref(location)} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                      Otvori u mapama
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="flex items-start space-x-4">
              <Phone className="h-6 w-6 text-primary mt-1" />
              <div>
                <h3 className="font-medium text-lg">Telefon</h3>
                <a href={telHref(phone)} className="text-gray-700">
                  {formatPhone(phone)}
                </a>
              </div>
            </div>

            {email && (
              <div className="flex items-start space-x-4">
                <Mail className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-medium text-lg">Email</h3>
                  <a href={`mailto:${email}`} className="text-gray-700">
                    {email}
                  </a>
                </div>
              </div>
            )}

            {hours.length > 0 && (
            <div className="flex items-start space-x-4">
              <Clock className="h-6 w-6 text-primary mt-1" />
              <div>
                <h3 className="font-medium text-lg">Radno vreme</h3>
                {hours.map((row) => (
                  <p key={row.days} className="text-gray-700">
                    {row.days}: {row.hours}
                  </p>
                ))}
              </div>
            </div>
            )}
          </div>

          {location && (
            <div className="h-[300px] md:h-full min-h-[300px] bg-gray-200 rounded-lg overflow-hidden">
              <iframe
                src={mapsEmbedSrc(location)}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title={`${name} na mapi`}
              ></iframe>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

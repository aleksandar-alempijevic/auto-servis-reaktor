import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function Contact() {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">Kontaktirajte nas</h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-medium text-lg">Adresa</h3>
                  <p className="text-gray-700">Čingrijina 28, Zvezdara, Beograd</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-medium text-lg">Telefon</h3>
                  <p className="text-gray-700">061 28 66 416</p>
                  <p className="text-gray-700">062 87 25 411</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-medium text-lg">Email</h3>
                  <p className="text-gray-700">info@autoservisreaktor.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-medium text-lg">Radno vreme</h3>
                  <p className="text-gray-700">Ponedeljak - Petak: 08:00 - 17:00</p>
                  <p className="text-gray-700">Subota: 08:00 - 14:00</p>
                  <p className="text-gray-700">Nedelja: Zatvoreno</p>
                </div>
              </div>
            </div>

            <div className="mt-8 h-[300px] bg-gray-200 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2830.9359901711193!2d20.48211491552803!3d44.79463997909871!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475a7a9f5fcce9f1%3A0x8a0f9c0c9e5c8e3a!2s%C4%8Cingrijina%2028%2C%20Beograd!5e0!3m2!1sen!2srs!4v1616661234567!5m2!1sen!2srs"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Auto Servis Reaktor lokacija"
              ></iframe>
            </div>
          </div>

          <div>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Ime i prezime
                  </label>
                  <Input id="name" name="name" required />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input id="email" name="email" type="email" required />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium">
                  Telefon
                </label>
                <Input id="phone" name="phone" required />
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">
                  Naslov
                </label>
                <Input id="subject" name="subject" required />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Poruka
                </label>
                <Textarea id="message" name="message" rows={4} required />
              </div>

              <Button type="submit" className="w-full">
                Pošalji poruku
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

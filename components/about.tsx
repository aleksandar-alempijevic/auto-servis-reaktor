import Image from "next/image"
import { CheckCircle } from "lucide-react"

export default function About() {
  const benefits = [
    "Sertifikovani profesionalni mehaničari",
    "Kvalitetni delovi i materijali",
    "Transparentne cene bez skrivenih troškova",
    "Garancija na sve popravke",
    "Moderna oprema i tehnologija",
    "Pogodna lokacija i radno vreme",
  ]

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">O nama</h2>
            <p className="text-lg mb-6 text-muted-foreground">
              Auto Servis Reaktor je osnovan sa ciljem da pruži kvalitetne usluge održavanja i popravke vozila po
              pristupačnim cenama. Naš tim iskusnih mehaničara ima stručnost i iskustvo da se bavi svim vrstama popravki
              i održavanja vozila.
            </p>
            <p className="text-lg mb-8 text-muted-foreground">
              Ponosimo se našom posvećenošću zadovoljstvu kupaca, transparentnim cenama i kvalitetnom izradom. Naša
              misija je da pružimo pouzdane, pristupačne i poštene usluge popravke automobila koje će naše kupce održati
              bezbednim na putu.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden">
            <Image
              src="/placeholder.svg?height=1000&width=800"
              alt="Auto Servis Reaktor tim"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

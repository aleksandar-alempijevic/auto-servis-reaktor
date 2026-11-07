import Image from "next/image"

export default function WhyUs() {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center">Zašto mi?</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Dugogodišnje iskustvo */}
          <div className="relative group overflow-hidden rounded-lg">
            <Image
              src="/placeholder.svg?height=600&width=800"
              alt="Dugogodišnje iskustvo"
              width={800}
              height={600}
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center p-6">
              <h3 className="text-white text-2xl font-bold mb-4">DUGOGODIŠNJE ISKUSTVO</h3>
              <p className="text-white text-sm">
                Naš tim iskusnih servisera postaraće se da vaše vozilo bude u najboljem mogućem stanju. Posvećeni smo
                tome da nam klijenti budu uvek zadovoljni.
              </p>
            </div>
          </div>

          {/* Povoljne cene */}
          <div className="relative group overflow-hidden rounded-lg">
            <Image
              src="/placeholder.svg?height=600&width=800"
              alt="Povoljne cene"
              width={800}
              height={600}
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center p-6">
              <h3 className="text-white text-2xl font-bold mb-4">POVOLJNE CENE</h3>
              <p className="text-white text-sm">
                Naše usluge nudimo vam uvek po povoljnim i fer cenama. Pozovite nas i uverite se i sami. Otvoreni smo za
                dogovor i potrudićemo se da vam izađemo u susret.
              </p>
            </div>
          </div>

          {/* Gradimo poverenje */}
          <div className="relative group overflow-hidden rounded-lg">
            <Image
              src="/placeholder.svg?height=600&width=800"
              alt="Gradimo poverenje"
              width={800}
              height={600}
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center p-6">
              <h3 className="text-white text-2xl font-bold mb-4">GRADIMO POVERENJE</h3>
              <p className="text-white text-sm">
                Želimo da nastavite da se oslanjate na nas i zato se trudimo da čuvamo međusobno poverenje i poštovanje.
                U nama imate sigurnog partnera.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

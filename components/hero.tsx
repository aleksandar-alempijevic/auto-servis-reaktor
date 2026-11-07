import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="relative bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center">
          <div className="w-full md:w-1/2 mb-6 md:mb-0">
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold mb-2">
                <span className="text-black">AUTO SERVIS</span>
              </h1>
              <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4">REAKTOR</h1>
              <p className="text-xl md:text-2xl font-semibold mb-6">061 28 66 416 ; 062 87 25 411</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button size="lg" asChild>
                  <Link href="/kontakt">Kontaktirajte nas</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/usluge">Naše usluge</Link>
                </Button>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <Image
              src="/placeholder.svg?height=600&width=800"
              alt="Auto Servis Reaktor"
              width={800}
              height={600}
              className="w-full h-auto rounded-lg"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}

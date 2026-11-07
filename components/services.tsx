import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Car, Gauge, Battery, Cog } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const services = [
  {
    title: "Kompjuterska dijagnostika",
    description: "Najsavremenija dijagnostika za precizno utvrđivanje kvarova na vozilu.",
    icon: Cog,
  },
  {
    title: "Servis kočnica",
    description: "Zamena kočionih pločica, diskova, doboša i kompletna provera kočionog sistema.",
    icon: Gauge,
  },
  {
    title: "Auto-elektrika",
    description: "Popravka i zamena električnih komponenti, akumulatora, alternatora i anlasera.",
    icon: Battery,
  },
  {
    title: "Servis trapa",
    description: "Pregled i popravka sistema za oslanjanje i upravljanje vozilom.",
    icon: Car,
  },
]

export default function Services() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">Naše usluge</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {services.map((service, index) => (
            <Card key={index} className="border border-gray-200 hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="mb-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm text-muted-foreground">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild>
            <Link href="/usluge">Pogledajte sve usluge</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

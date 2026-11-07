import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wrench, Car, Gauge, Battery, Thermometer, Snowflake, PenToolIcon as Tool, Cog } from "lucide-react"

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
  {
    title: "Redovan servis",
    description: "Zamena ulja, filtera i redovno održavanje prema preporuci proizvođača.",
    icon: Wrench,
  },
  {
    title: "Servis izduvnog sistema",
    description: "Popravka i zamena izduvnih sistema, katalizatora i DPF filtera.",
    icon: Tool,
  },
  {
    title: "Servis grejanja",
    description: "Popravka sistema za grejanje i ventilaciju u vozilu.",
    icon: Thermometer,
  },
  {
    title: "Servis klima uređaja",
    description: "Punjenje, dezinfekcija i popravka klima uređaja u vozilu.",
    icon: Snowflake,
  },
]

export default function UslugePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8 text-center">Naše usluge</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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

      <div className="mt-12 bg-gray-50 p-6 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">Dodatne usluge</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Zamena i balansiranje guma</li>
          <li>Zamena amortizera</li>
          <li>Zamena kvačila</li>
          <li>Zamena zupčastog kaiša</li>
          <li>Popravka i punjenje klima uređaja</li>
          <li>Servis turbine</li>
          <li>Popravka motora</li>
          <li>Priprema vozila za tehnički pregled</li>
        </ul>
      </div>
    </div>
  )
}

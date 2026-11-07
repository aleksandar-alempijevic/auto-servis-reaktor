import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Service } from "@/sanity/lib/content"

export default function Services({ services }: { services: Service[] }) {
  return (
    <section id="usluge" className="py-12 bg-gray-50 scroll-mt-4">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">Naše usluge</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service) => (
            <Card key={service._key} className="border border-gray-200 hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">{service.title}</CardTitle>
                {service.description && (
                  <CardDescription className="text-sm text-muted-foreground">{service.description}</CardDescription>
                )}
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

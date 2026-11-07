import Hero from "@/components/hero"
import WhyUs from "@/components/why-us"
import Services from "@/components/services"
import Gallery from "@/components/gallery"
import Contact from "@/components/contact"
import { getGallery, getServices, getSettings } from "@/sanity/lib/content"

export default async function Home() {
  const [settings, services, images] = await Promise.all([getSettings(), getServices(), getGallery()])

  return (
    <div className="min-h-screen">
      <Hero phone={settings.phone} />
      <WhyUs />
      <Services services={services} />
      <Gallery images={images} />
      <Contact settings={settings} />
    </div>
  )
}

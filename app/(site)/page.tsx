import Header from "@/components/header"
import Hero from "@/components/hero"
import WhyUs from "@/components/why-us"
import Services from "@/components/services"
import Gallery from "@/components/gallery"
import { SocialCard } from "@/components/social-links"
import Contact from "@/components/contact"
import StructuredData from "@/components/structured-data"
import { getGallery, getNavItems, getServices, getSettings } from "@/sanity/lib/content"

export default async function Home() {
  const [settings, services, images, navItems] = await Promise.all([
    getSettings(),
    getServices(),
    getGallery(),
    getNavItems(),
  ])

  return (
    <>
      <StructuredData settings={settings} />
      <Header settings={settings} navItems={navItems} overHero />
      <main className="flex-1">
        <Hero settings={settings} />
        <WhyUs />
        <Services services={services} />
        <Gallery images={images} socialCard={<SocialCard facebook={settings.facebook} instagram={settings.instagram} />} />
        <Contact settings={settings} />
      </main>
    </>
  )
}

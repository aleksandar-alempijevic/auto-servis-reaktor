import Header from "@/components/header"
import Hero from "@/components/hero"
import WhyUs from "@/components/why-us"
import Reviews from "@/components/reviews"
import Services from "@/components/services"
import PartBrands from "@/components/part-brands"
import Gallery from "@/components/gallery"
import { SocialCard } from "@/components/social-links"
import Contact from "@/components/contact"
import StructuredData from "@/components/structured-data"
import { getGallery, getNavItems, getPartBrands, getReviews, getServices, getSettings } from "@/sanity/lib/content"

export default async function Home() {
  const [settings, services, images, navItems, reviews, partBrands] = await Promise.all([
    getSettings(),
    getServices(),
    getGallery(),
    getNavItems(),
    getReviews(),
    getPartBrands(),
  ])

  return (
    <>
      <StructuredData settings={settings} services={services} />
      <Header settings={settings} navItems={navItems} overHero />
      <main className="flex-1">
        <Hero settings={settings} />
        <WhyUs />
        <Reviews reviews={reviews} />
        <Services services={services} />
        <PartBrands brands={partBrands} />
        <Gallery images={images} socialCard={<SocialCard facebook={settings.facebook} instagram={settings.instagram} />} />
        <Contact settings={settings} />
      </main>
    </>
  )
}

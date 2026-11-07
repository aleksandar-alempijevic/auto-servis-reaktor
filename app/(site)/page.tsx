import Hero from "@/components/hero"
import WhyUs from "@/components/why-us"
import Services from "@/components/services"
import About from "@/components/about"
import Contact from "@/components/contact"
import Gallery from "@/components/gallery"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <WhyUs />
      <Services />
      <About />
      <Gallery />
      <Contact />
    </div>
  )
}

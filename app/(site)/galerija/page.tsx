import Image from "next/image"

const galleryImages = [
  {
    src: "/placeholder.svg?height=600&width=800",
    alt: "Auto servis radionica",
    title: "Naša radionica",
  },
  {
    src: "/placeholder.svg?height=600&width=800",
    alt: "Mehaničar radi na motoru",
    title: "Popravka motora",
  },
  {
    src: "/placeholder.svg?height=600&width=800",
    alt: "Dijagnostika vozila",
    title: "Kompjuterska dijagnostika",
  },
  {
    src: "/placeholder.svg?height=600&width=800",
    alt: "Zamena ulja",
    title: "Zamena ulja i filtera",
  },
  {
    src: "/placeholder.svg?height=600&width=800",
    alt: "Popravka kočnica",
    title: "Servis kočionog sistema",
  },
  {
    src: "/placeholder.svg?height=600&width=800",
    alt: "Popravka klima uređaja",
    title: "Servis klima uređaja",
  },
  {
    src: "/placeholder.svg?height=600&width=800",
    alt: "Zamena guma",
    title: "Montaža i balansiranje guma",
  },
  {
    src: "/placeholder.svg?height=600&width=800",
    alt: "Elektrika na vozilu",
    title: "Popravka auto-elektrike",
  },
  {
    src: "/placeholder.svg?height=600&width=800",
    alt: "Servis vozila",
    title: "Redovan servis",
  },
]

export default function GalerijaPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8 text-center">Galerija</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {galleryImages.map((image, index) => (
          <div key={index} className="group relative overflow-hidden rounded-lg shadow-md">
            <Image
              src={image.src || "/placeholder.svg"}
              alt={image.alt}
              width={800}
              height={600}
              className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
              <div className="p-4 w-full">
                <h3 className="text-white font-medium text-lg">{image.title}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

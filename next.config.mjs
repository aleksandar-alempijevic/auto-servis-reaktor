/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // The site and the Studio have separate root layouts, so unmatched URLs
    // need a 404 page of their own.
    globalNotFound: true,
  },
  images: {
    // AVIF where the browser takes it: noticeably smaller than WebP for the hero artwork and photos.
    formats: ["image/avif", "image/webp"],
  },
  // The old GoDaddy site's pages, so old links and search results land on the matching section (d30).
  async redirects() {
    return [
      { source: "/usluge", destination: "/#usluge", permanent: true },
      { source: "/galerija", destination: "/#galerija", permanent: true },
      { source: "/kontakt", destination: "/#kontakt", permanent: true },
      { source: "/po%C4%8Detna", destination: "/", permanent: true },
      // The same page typed without the accent.
      { source: "/pocetna", destination: "/", permanent: true },
    ]
  },
}

export default nextConfig

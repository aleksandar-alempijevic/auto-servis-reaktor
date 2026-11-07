/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // The site and the Studio have separate root layouts, so unmatched URLs
    // need a 404 page of their own.
    globalNotFound: true,
  },
}

export default nextConfig

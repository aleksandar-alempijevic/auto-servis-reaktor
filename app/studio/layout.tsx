import type React from "react"

// The Studio gets its own root layout so the site's global CSS and font
// don't leak into Sanity's UI.
export default function StudioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sr">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}

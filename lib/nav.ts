export type NavItem = { name: string; href: string }

// The page's sections, linked from the header and the phone menu. A section that has
// nothing to show isn't rendered, so its link is left out too.
export function navItemsFor({ services, images, hours }: { services: number; images: number; hours: number }) {
  return [
    services > 0 && { name: "Usluge", href: "/#usluge" },
    images > 0 && { name: "Galerija", href: "/#galerija" },
    hours > 0 && { name: "Radno vreme", href: "/#radno-vreme" },
    { name: "Kontakt", href: "/#kontakt" },
  ].filter((item): item is NavItem => !!item)
}

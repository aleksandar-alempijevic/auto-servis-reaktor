import SectionHeading from "@/components/section-heading"
import { cn, container, countLabel } from "@/lib/utils"
import type { Service } from "@/sanity/lib/content"

// Services as named tiles, without photos (d19).
export default function Services({ services }: { services: Service[] }) {
  if (services.length === 0) return null

  return (
    <section id="usluge" className="scroll-mt-4">
      <div className={cn(container, "flex flex-col gap-4 py-10 lg:gap-6 lg:py-[72px]")}>
        <div className="flex items-baseline justify-between gap-4">
          <SectionHeading>Usluge</SectionHeading>
          <span className="text-[13px] text-subtle lg:text-sm">{countLabel(services.length, ["usluga", "usluge", "usluga"])}</span>
        </div>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-[repeat(auto-fill,minmax(260px,1fr))] lg:gap-2.5">
          {services.map((service) => (
            <li
              key={service._key}
              className="flex min-h-[60px] items-center gap-2.5 rounded-[10px] border border-line px-3.5 py-3 lg:min-h-[68px] lg:gap-3 lg:rounded-xl lg:px-[18px] lg:py-3.5"
            >
              <span aria-hidden="true" className="size-1.5 flex-none bg-ink lg:size-[7px]" />
              <span className="flex flex-col gap-0.5">
                <span className="text-[15px] font-semibold leading-[1.3] lg:text-base">{service.title}</span>
                {service.description && <span className="text-sm text-body">{service.description}</span>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

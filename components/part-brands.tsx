import SectionHeading from "@/components/section-heading"
import { cn, container } from "@/lib/utils"

// The parts brands the shop uses, as plain names rather than logos (d25), closing the services.
// Nothing shows without brands.
export default function PartBrands({ brands }: { brands: string[] }) {
  if (brands.length === 0) return null

  return (
    <section aria-labelledby="proverene-marke">
      <div className={cn(container, "pb-10 lg:pb-[72px]")}>
        <div className="flex flex-col gap-4 border-t border-line pt-8 lg:flex-row lg:items-baseline lg:gap-10">
          <SectionHeading id="proverene-marke" className="flex-none text-2xl lg:text-[28px]">
            Koristimo proverene delove
          </SectionHeading>
          <ul className="flex flex-wrap gap-x-6 gap-y-1.5 font-display-upright text-[22px] font-bold uppercase leading-tight tracking-[0.5px] text-body lg:text-2xl">
            {brands.map((brand, index) => (
              <li key={`${index}-${brand}`}>{brand}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

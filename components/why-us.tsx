import SectionHeading from "@/components/section-heading"
import { cn, container } from "@/lib/utils"

const reasons = [
  {
    title: "Dugogodišnje iskustvo",
    text: "Naš tim iskusnih servisera postaraće se da vaše vozilo bude u najboljem mogućem stanju. Posvećeni smo tome da nam klijenti budu uvek zadovoljni.",
  },
  {
    title: "Povoljne cene",
    text: "Naše usluge nudimo vam uvek po povoljnim i fer cenama. Pozovite nas i uverite se i sami. Otvoreni smo za dogovor i potrudićemo se da vam izađemo u susret.",
  },
  {
    title: "Gradimo poverenje",
    text: "Želimo da nastavite da se oslanjate na nas i zato se trudimo da čuvamo međusobno poverenje i poštovanje. U nama imate sigurnog partnera.",
  },
]

export default function WhyUs() {
  return (
    <section aria-labelledby="zasto-mi" className="bg-paper">
      <div className={cn(container, "flex flex-col gap-[22px] py-10 lg:py-12")}>
        {/* Desktop shows the three reasons without a visible heading. */}
        <SectionHeading id="zasto-mi" className="lg:sr-only">
          Zašto mi
        </SectionHeading>
        <ol className="grid gap-[22px] lg:grid-cols-3 lg:gap-8">
          {reasons.map((reason, index) => (
            <li key={reason.title} className="flex gap-4">
              <span
                aria-hidden="true"
                className="w-8 flex-none font-display text-[28px] font-extrabold italic leading-none text-ink lg:w-9 lg:text-[32px]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-1 lg:gap-1.5">
                <h3 className="text-[17px] font-bold lg:text-lg">{reason.title}</h3>
                <p className="text-[15px] leading-[1.55] text-body">{reason.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

import { ArrowUpRight, Star } from "lucide-react"
import SectionHeading from "@/components/section-heading"
import { buttonClass } from "@/lib/button-classes"
import { bleedRight, cn, container, countLabel, gutterRight } from "@/lib/utils"
import type { Reviews as ReviewsContent } from "@/sanity/lib/content"

// The rating as five stars, read out as "4 od 5 zvezdica". Only for the 1–5 the Studio allows.
function Stars({ rating }: { rating?: number }) {
  if (rating === undefined || !Number.isInteger(rating) || rating < 1 || rating > 5) return null
  return (
    <div role="img" aria-label={`${rating} od 5 zvezdica`} className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={cn("size-[18px]", index < rating ? "fill-ink text-ink" : "fill-line text-line")}
        />
      ))}
    </div>
  )
}

// "4,8 ★ · 140 recenzija na Google-u", read out as "Ocena 4,8 od 5 na osnovu 140 recenzija na
// Google-u". Plain text: the button beside it already links to the listing. Only when both
// numbers are set.
function GoogleSummary({ rating, count }: { rating?: number; count?: number }) {
  if (!rating || !count) return null
  const score = rating.toFixed(1).replace(".", ",")
  return (
    <p
      role="img"
      aria-label={`Ocena ${score} od 5 na osnovu ${countLabel(count, ["recenzije", "recenzije", "recenzija"])} na Google-u`}
      className="flex min-h-11 items-center gap-1.5 self-start text-[15px] font-semibold"
    >
      {score}
      <Star aria-hidden="true" className="size-4 fill-ink text-ink" />
      <span className="text-subtle">·</span>
      {countLabel(count, ["recenzija", "recenzije", "recenzija"])} na Google-u
    </p>
  )
}

// Good reviews from the shop's Google listing, entered in the Studio, with a link to all of
// them (d24). Phones and tablets swipe through a row of cards of equal height (it scrolls with
// the keyboard too); desktop shows a grid whose cards keep their own height, so one long
// review doesn't stretch its row-mates. Texts show as entered, in whatever language the
// reviewer wrote. Nothing shows without reviews.
// Deliberately not in the search record: Google doesn't accept reviews a business shows of itself.
export default function Reviews({ reviews }: { reviews: ReviewsContent }) {
  const { googleUrl, googleRating, googleReviewCount, items } = reviews
  if (items.length === 0) return null

  return (
    <section id="recenzije" aria-labelledby="recenzije-naslov" className="scroll-mt-4">
      {/* One column on phones (heading, summary, cards, link). On desktop the link moves up
          beside the heading. */}
      <div className={cn(container, "grid gap-4 py-10 lg:grid-cols-[1fr_auto] lg:gap-6 lg:py-[72px]")}>
        <SectionHeading id="recenzije-naslov" className="lg:col-start-1 lg:row-start-1">
          Šta kažu klijenti
        </SectionHeading>
        <GoogleSummary rating={googleRating} count={googleReviewCount} />
        <div
          role="region"
          aria-labelledby="recenzije-naslov"
          tabIndex={0}
          className={cn(
            bleedRight,
            gutterRight,
            "snap-x snap-mandatory overflow-x-auto rounded-xl pb-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:col-span-2 lg:mr-0 lg:overflow-visible lg:p-0",
          )}
        >
          <ul className="flex gap-2.5 lg:grid lg:grid-cols-3 lg:items-start lg:gap-3">
            {items.map((review) => (
              <li
                key={review._key}
                className="flex w-[85%] max-w-[340px] flex-none snap-start flex-col gap-3 rounded-xl border border-line p-5 lg:w-auto lg:max-w-none"
              >
                <Stars rating={review.rating} />
                <blockquote className="whitespace-pre-line break-words text-[15px] leading-[1.55]">{review.text}</blockquote>
                <p className="mt-auto text-sm font-semibold text-body">— {review.name}</p>
              </li>
            ))}
          </ul>
        </div>
        {googleUrl && (
          <a
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            // Full width with a smaller label on phones, so it stays on one line at 390px.
            className={cn(
              buttonClass("outline"),
              "w-full px-4 text-[15px] lg:col-start-2 lg:row-start-1 lg:w-auto lg:self-end lg:px-5 lg:text-base",
            )}
          >
            Pogledajte sve recenzije na Google-u
            <ArrowUpRight aria-hidden="true" className="size-[18px]" />
          </a>
        )}
      </div>
    </section>
  )
}

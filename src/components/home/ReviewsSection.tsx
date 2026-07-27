import { ReviewCard } from '@/components/cards/ReviewCard'
import { SectionReveal } from '@/components/motion/SectionReveal'
import { T } from '@/lib/i18n'
import type { Review } from '@/payload-types'

type Props = {
  reviews: Review[]
  googleReviewsUrl?: string | null
  googleRating?: number | null
}

// Renders nothing until real reviews exist in the CMS — never an empty
// or fabricated reviews widget.
export function ReviewsSection({ reviews, googleReviewsUrl, googleRating }: Props) {
  if (reviews.length === 0) return null

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <SectionReveal>
        <h2 className="font-display text-center text-3xl font-bold uppercase md:text-4xl">
          <T k="sec.reviewsPre" />
          <span className="text-accent">
            <T k="sec.reviewsHl" />
          </span>
        </h2>
        {googleRating && (
          <p className="mt-4 flex items-center justify-center gap-2">
            <span className="border-line bg-base-2 flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold">
              <span className="text-accent" aria-hidden="true">
                ★
              </span>
              <span dir="ltr" className="tabular-nums">
                {googleRating.toFixed(1)} / 5
              </span>
              <span className="text-muted font-normal">· Google</span>
            </span>
          </p>
        )}
      </SectionReveal>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {reviews.slice(0, 6).map((review, i) => (
          <SectionReveal key={review.id} delay={i * 0.08}>
            <ReviewCard review={review} />
          </SectionReveal>
        ))}
      </div>
      {googleReviewsUrl && (
        <p className="mt-8 text-center">
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener"
            className="text-accent text-sm font-semibold hover:underline"
          >
            Read all reviews on Google →
          </a>
        </p>
      )}
    </section>
  )
}

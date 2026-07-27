import { ReviewCard } from '@/components/cards/ReviewCard'
import { SectionReveal } from '@/components/motion/SectionReveal'
import { T } from '@/lib/i18n'
import type { Review } from '@/payload-types'

type Props = {
  reviews: Review[]
  googleReviewsUrl?: string | null
}

// Renders nothing until real reviews exist in the CMS — never an empty
// or fabricated reviews widget.
export function ReviewsSection({ reviews, googleReviewsUrl }: Props) {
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

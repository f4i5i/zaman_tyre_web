import type { Review } from '@/payload-types'

function Stars({ rating }: { rating: number }) {
  return (
    <div className="text-accent flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className={`size-4 ${i < rating ? '' : 'opacity-25'}`}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2l2.9 6.26 6.6.72-4.9 4.55 1.34 6.47L12 16.77 6.06 20l1.34-6.47L2.5 8.98l6.6-.72L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="border-line bg-base-2 rounded-2xl border p-6">
      <Stars rating={review.rating} />
      <blockquote className="mt-4 text-sm leading-relaxed text-white/90">
        “{review.quote}”
      </blockquote>
      <figcaption className="text-muted mt-4 text-sm">
        <span className="font-semibold text-white">{review.author}</span>
        {review.source && <span> · {review.source}</span>}
      </figcaption>
    </figure>
  )
}

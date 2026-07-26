type FAQ = { question: string; answer: string; id?: string | null }

// Native <details>/<summary> — accessible, zero-JS accordion.
export function FAQAccordion({ items }: { items: FAQ[] }) {
  if (items.length === 0) return null

  return (
    <div className="space-y-3">
      {items.map((faq) => (
        <details
          key={faq.id ?? faq.question}
          className="group border-line bg-base-2 rounded-xl border"
        >
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3.5 font-semibold [&::-webkit-details-marker]:hidden">
            {faq.question}
            <span className="text-accent transition-transform duration-200 group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="text-muted px-5 pb-4 text-sm leading-relaxed">{faq.answer}</p>
        </details>
      ))}
    </div>
  )
}

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { CTABand } from '@/components/home/CTABand'
import { WhatsAppIcon, ClockIcon } from '@/components/icons'
import { SectionReveal } from '@/components/motion/SectionReveal'
import { RichText } from '@/components/RichText'
import { ServiceIcon } from '@/components/ServiceIcon'
import { FAQJsonLd } from '@/components/seo/FAQJsonLd'
import { FAQAccordion } from '@/components/services/FAQAccordion'
import { ButtonLink } from '@/components/ui/Button'
import { getService, getServices, getSettings } from '@/lib/content'
import { serviceMessage, waLink } from '@/lib/whatsapp'

export const revalidate = 3600

export async function generateStaticParams() {
  const services = await getServices()
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = await getService(slug)
  if (!service) return {}
  return {
    title: `${service.title} in Wah Cantt & Islamabad — ${service.priceRange} | Zaman Tyre Trader`,
    description: `${service.title} at Zaman Tyre Trader: ${service.priceRange}, done in ${service.duration} while you wait. Two branches — Wah Cantt & B-17 Islamabad, open daily 9am–9pm.`,
  }
}

const processSteps = [
  { title: 'Inspect', text: 'We check your tyres, wheels and the problem you describe.' },
  { title: 'Recommend', text: 'You get honest options with clear prices — premium to budget.' },
  { title: 'Do the job', text: 'Computerized equipment, experienced fitters, done while you wait.' },
  { title: 'Quality check', text: 'Final torque, pressure and road-feel check before you drive off.' },
]

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [settings, service] = await Promise.all([getSettings(), getService(slug)])
  if (!service) notFound()

  const telHref = `tel:+${settings.whatsappNumber}`
  const waHref = waLink(serviceMessage(service.title))

  return (
    <main className="pt-24 md:pt-32">
      <FAQJsonLd items={service.faq ?? []} />
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionReveal>
          <div className="text-accent">
            <ServiceIcon icon={service.icon} className="size-12" />
          </div>
          <h1 className="font-display mt-5 max-w-3xl text-4xl font-bold uppercase md:text-5xl">
            {service.title} <span className="text-accent">in Wah Cantt &amp; Islamabad</span>
          </h1>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="border-line bg-base-2 flex items-center gap-2 rounded-full border px-4 py-2 text-sm">
              <ClockIcon className="text-accent size-4" /> {service.duration}
            </span>
            <span className="border-line bg-base-2 text-accent rounded-full border px-4 py-2 text-sm font-semibold">
              {service.priceRange}
            </span>
          </div>

          <div className="mt-8 max-w-2xl">
            <RichText data={service.description} />
          </div>

          <div className="mt-8">
            <ButtonLink variant="whatsapp" href={waHref} target="_blank" rel="noopener">
              <WhatsAppIcon /> WhatsApp for Exact Price
            </ButtonLink>
          </div>
        </SectionReveal>

        {/* What's included */}
        {service.bullets && service.bullets.length > 0 && (
          <SectionReveal className="mt-16">
            <h2 className="font-display text-2xl font-bold uppercase">
              What&apos;s <span className="text-accent">Included</span>
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {service.bullets.map((b) => (
                <li
                  key={b.id}
                  className="border-line bg-base-2 flex items-start gap-3 rounded-xl border p-4 text-sm"
                >
                  <span className="bg-accent mt-1.5 size-1.5 shrink-0 rounded-full" />
                  {b.text}
                </li>
              ))}
            </ul>
          </SectionReveal>
        )}

        {/* Process */}
        <SectionReveal className="mt-16">
          <h2 className="font-display text-2xl font-bold uppercase">
            How It <span className="text-accent">Works</span>
          </h2>
          <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="border-line bg-base-2 rounded-2xl border p-5">
                <span className="font-display text-accent text-3xl font-bold">{i + 1}</span>
                <h3 className="mt-2 font-bold">{step.title}</h3>
                <p className="text-muted mt-1.5 text-sm leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </SectionReveal>

        {/* FAQ */}
        {service.faq && service.faq.length > 0 && (
          <SectionReveal className="mt-16">
            <h2 className="font-display text-2xl font-bold uppercase">
              Common <span className="text-accent">Questions</span>
            </h2>
            <div className="mt-6 max-w-2xl">
              <FAQAccordion items={service.faq} />
            </div>
          </SectionReveal>
        )}
      </div>

      <div className="mt-20">
        <CTABand
          phone={settings.phone}
          telHref={telHref}
          waHref={waHref}
          heading={`Book ${service.title} today`}
          sub={`${service.duration} while you wait · ${service.priceRange} · both branches, daily 9am–9pm.`}
        />
      </div>
    </main>
  )
}

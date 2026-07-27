import type { Metadata } from 'next'

import { ServiceCard } from '@/components/cards/ServiceCard'
import { CTABand } from '@/components/home/CTABand'
import { SectionReveal } from '@/components/motion/SectionReveal'
import { PricingTable } from '@/components/services/PricingTable'
import { getServicesBilingual, getSettings } from '@/lib/content'
import { waLink } from '@/lib/whatsapp'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Tyre Services & Prices in Wah Cantt & Islamabad | Zaman Tyre Trader',
  description:
    'Tyre change, wheel balancing, 3D alignment, nitrogen air, oil change and rims — real prices, done while you wait. Two branches, open daily 9am–9pm.',
}

export default async function ServicesPage() {
  const [settings, services] = await Promise.all([getSettings(), getServicesBilingual()])
  const telHref = `tel:+${settings.whatsappNumber}`
  const waHref = waLink(settings.whatsappPrefill)

  return (
    <main className="pt-24 md:pt-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionReveal>
          <h1 className="font-display max-w-2xl text-4xl font-bold uppercase md:text-5xl">
            Services &amp; <span className="text-accent">Prices</span>
          </h1>
          <p className="text-muted mt-4 max-w-xl">
            Every price below is a real range, not a teaser. The exact quote depends on your
            vehicle and tyre choice — WhatsApp us for a fixed price in minutes.
          </p>
        </SectionReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <SectionReveal key={service.id} delay={(i % 3) * 0.08}>
              <ServiceCard service={service} />
            </SectionReveal>
          ))}
        </div>

        {/* Pricing table */}
        <SectionReveal className="mt-16">
          <h2 className="font-display text-2xl font-bold uppercase">
            Price <span className="text-accent">List</span>
          </h2>
          <PricingTable services={services} />
        </SectionReveal>
      </div>

      <div className="mt-20">
        <CTABand
          phone={settings.phone}
          telHref={telHref}
          waHref={waHref}
          heading="Not sure what you need?"
          sub="Describe the problem on WhatsApp — vibration, pulling, worn tyres — and we'll tell you what it needs and what it costs."
        />
      </div>
    </main>
  )
}

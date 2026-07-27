import type { Metadata } from 'next'

import { CTABand } from '@/components/home/CTABand'
import { SectionReveal } from '@/components/motion/SectionReveal'
import { StatCounter } from '@/components/motion/StatCounter'
import { getSettings } from '@/lib/content'
import { waLink } from '@/lib/whatsapp'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'About Zaman Tyre Trader — 20+ Years of Trust | Wah Cantt & Islamabad',
  description:
    'From a single shop on GT Road Wah Cantt to two full-service branches. The story and values behind Zaman Tyre Trader: quality first, honest pricing, and 20+ years of trust.',
}

const values = [
  {
    title: 'Quality First',
    text: 'Every tyre we sell is genuine and storage-fresh. We would rather lose a sale than fit a tyre we don’t trust.',
  },
  {
    title: 'Customer Focus',
    text: 'We recommend what your car and budget actually need — premium when it’s worth it, budget when it isn’t.',
  },
  {
    title: 'Trust & Reliability',
    text: 'Two decades of repeat customers who send their families to us. That reputation is the business.',
  },
  {
    title: 'Excellence',
    text: 'Computerized balancing, 3D alignment, trained fitters — done properly the first time, while you wait.',
  },
]

export default async function AboutPage() {
  const settings = await getSettings()
  const telHref = `tel:+${settings.whatsappNumber}`
  const waHref = waLink(settings.whatsappPrefill)
  const stats = {
    brands: settings.stats?.brands ?? 90,
    years: settings.stats?.years ?? 20,
    branches: settings.stats?.branches ?? 2,
  }

  return (
    <main className="pt-24 md:pt-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionReveal>
          <h1 className="font-display max-w-3xl text-4xl font-bold uppercase md:text-5xl">
            The Tyre Shop Your <span className="text-accent">Neighbours Recommend</span>
          </h1>
          <div className="text-muted mt-6 max-w-2xl space-y-4 leading-relaxed">
            <p>
              Zaman Tyre Trader started more than twenty years ago as a single shop on GT Road,
              Wah Cantt, with a simple promise: sell the right tyre at an honest price and fit it
              properly. No shortcuts, no fakes, no pressure.
            </p>
            <p>
              That promise built a customer base that kept coming back — and sending their
              families. Today we run two full-service branches: the original Wah Cantt shop and
              our newer branch in B-17 Multi Gardens, Islamabad, both stocking over 90 brands
              from premium Michelin, Yokohama and Dunlop to dependable imported and Chinese
              options.
            </p>
            <p>
              Same owners, same standards, same phone number. If your car needs tyres, wheels,
              alignment or a quick oil change — we&apos;re open every day, 9am to 9pm.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          <StatCounter to={stats.brands} suffix="+" label="stats.brands" />
          <StatCounter to={stats.years} suffix="+" label="stats.years" />
          <StatCounter to={stats.branches} label="stats.branches" />
        </div>

        <SectionReveal className="mt-16">
          <h2 className="font-display text-2xl font-bold uppercase">
            What We <span className="text-accent">Stand For</span>
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="border-line bg-base-2 rounded-2xl border p-6">
                <h3 className="font-display text-accent font-bold">{value.title}</h3>
                <p className="text-muted mt-2 text-sm leading-relaxed">{value.text}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>

      <div className="mt-20">
        <CTABand
          phone={settings.phone}
          telHref={telHref}
          waHref={waHref}
          heading="Twenty years of trust, one message away"
          sub="Tell us what you drive — we'll take care of the rest."
        />
      </div>
    </main>
  )
}

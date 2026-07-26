import { BranchCard } from '@/components/cards/BranchCard'
import { ServiceCard } from '@/components/cards/ServiceCard'
import { BrandStrip } from '@/components/home/BrandStrip'
import { CTABand } from '@/components/home/CTABand'
import { Hero } from '@/components/home/Hero'
import { ReviewsSection } from '@/components/home/ReviewsSection'
import { TyreAnatomy } from '@/components/home/TyreAnatomy'
import { TyreCharts } from '@/components/home/TyreCharts'
import { TyreFinder } from '@/components/home/TyreFinder'
import { VehicleFinder, type VehicleItem } from '@/components/home/VehicleFinder'
import { SectionReveal } from '@/components/motion/SectionReveal'
import { StatCounter } from '@/components/motion/StatCounter'
import { LocalBusinessJsonLd } from '@/components/seo/LocalBusinessJsonLd'
import {
  getBranches,
  getBrands,
  getReviews,
  getServices,
  getSettings,
  getVehicles,
} from '@/lib/content'
import { waLink } from '@/lib/whatsapp'
import type { Media } from '@/payload-types'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export const revalidate = 3600

const valueProps = [
  {
    title: 'Quality First',
    text: 'Only genuine tyres from authorized channels — no seconds, no fakes.',
  },
  {
    title: 'While-You-Wait Service',
    text: 'Most jobs done in under an hour with computerized equipment.',
  },
  {
    title: 'Honest Pricing',
    text: 'Clear price ranges up front. Options for every budget, no pressure.',
  },
  {
    title: 'Trust & Reliability',
    text: '20+ years serving Wah Cantt and Islamabad, two full-service branches.',
  },
]

export default async function Home() {
  const [settings, services, branches, brands, reviews, vehicleDocs] = await Promise.all([
    getSettings(),
    getServices(),
    getBranches(),
    getBrands(),
    getReviews(),
    getVehicles(),
  ])

  const vehicles: VehicleItem[] = vehicleDocs.map((v) => ({
    id: v.id,
    make: v.make,
    model: v.model,
    type: v.type,
    sizes: (v.sizes ?? []).map((s) => ({ size: s.size, note: s.note })),
    tyreType: v.tyreType,
    terrain: v.terrain,
    brands: v.brands,
    note: v.note,
  }))

  const telHref = `tel:+${settings.whatsappNumber}`
  const waHref = waLink(settings.whatsappPrefill)
  const directionsHref =
    branches[0]?.directionsUrl ??
    'https://www.google.com/maps/search/?api=1&query=Zaman+Tyre+Trader'
  const stats = {
    brands: settings.stats?.brands ?? 90,
    years: settings.stats?.years ?? 20,
    branches: settings.stats?.branches ?? 2,
  }
  const slides = (settings.heroSlides ?? [])
    .map((s) => s.image)
    .filter((img): img is Media => typeof img === 'object' && img !== null && !!img.url)
    .map((img) => ({ url: img.url!, alt: img.alt }))

  return (
    <main>
      {branches.map((branch) => (
        <LocalBusinessJsonLd
          key={branch.id}
          branch={branch}
          settings={settings}
          siteUrl={siteUrl}
          pageUrl={siteUrl}
        />
      ))}
      <Hero
        phone={settings.phone}
        telHref={telHref}
        waHref={waHref}
        directionsHref={directionsHref}
        stats={stats}
        slides={slides}
      />

      {/* Tyre Finder */}
      <section className="mx-auto max-w-4xl px-4 pb-20 md:px-6" id="tyre-finder">
        <SectionReveal>
          <TyreFinder />
        </SectionReveal>
      </section>

      {/* Services */}
      <section className="bg-base-2/40 py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SectionReveal>
            <h2 className="font-display text-center text-3xl font-bold uppercase md:text-4xl">
              Complete <span className="text-accent">Wheel Care</span>
            </h2>
            <p className="text-muted mx-auto mt-3 max-w-lg text-center">
              Six services, two branches, one standard: done properly while you wait.
            </p>
          </SectionReveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <SectionReveal key={service.id} delay={(i % 3) * 0.08}>
                <ServiceCard service={service} />
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tyres by vehicle */}
      <section className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-6" id="by-vehicle">
        <SectionReveal>
          <h2 className="font-display text-center text-3xl font-bold uppercase md:text-4xl">
            Tyres for <span className="text-accent">Your Vehicle</span>
          </h2>
          <p className="text-muted mx-auto mt-3 max-w-lg text-center">
            From Mehran to Land Cruiser — search your car and see the factory size, the right
            tyre type for your roads, and the brands we recommend.
          </p>
        </SectionReveal>
        <div className="mt-10">
          <VehicleFinder vehicles={vehicles} />
        </div>
      </section>

      {/* Know your tyre */}
      <section className="bg-base-2/40 py-20" id="know-your-tyre">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SectionReveal>
            <h2 className="font-display text-center text-3xl font-bold uppercase md:text-4xl">
              Read Your Tyre <span className="text-accent">Like a Pro</span>
            </h2>
            <p className="text-muted mx-auto mt-3 max-w-lg text-center">
              Every marking on your tyre&apos;s sidewall means something — size, speed, load,
              even the week it was made. Tap each one to decode it.
            </p>
          </SectionReveal>
          <div className="mt-12">
            <TyreAnatomy />
          </div>
          <SectionReveal>
            <TyreCharts />
          </SectionReveal>
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <StatCounter to={stats.brands} suffix="+" label="Tyre Brands" />
          <StatCounter to={stats.years} suffix="+" label="Years Experience" />
          <StatCounter to={stats.branches} label="Branches" />
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((prop, i) => (
            <SectionReveal key={prop.title} delay={i * 0.08}>
              <div className="border-line bg-base-2 h-full rounded-2xl border p-6">
                <h3 className="font-display text-accent font-bold">{prop.title}</h3>
                <p className="text-muted mt-2 text-sm leading-relaxed">{prop.text}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      <BrandStrip brands={brands} />

      {/* Branches */}
      <section className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-6" id="branches">
        <SectionReveal>
          <h2 className="font-display text-center text-3xl font-bold uppercase md:text-4xl">
            Two Branches, <span className="text-accent">Same Standard</span>
          </h2>
        </SectionReveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {branches.map((branch, i) => (
            <SectionReveal key={branch.id} delay={i * 0.1}>
              <BranchCard
                branch={branch}
                phone={settings.phone}
                telHref={telHref}
                hours={settings.hours}
              />
            </SectionReveal>
          ))}
        </div>
      </section>

      <ReviewsSection reviews={reviews} googleReviewsUrl={settings.googleReviewsUrl} />

      <CTABand phone={settings.phone} telHref={telHref} waHref={waHref} />
    </main>
  )
}

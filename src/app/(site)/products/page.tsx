import type { Metadata } from 'next'

import { CTABand } from '@/components/home/CTABand'
import { TyreFinder } from '@/components/home/TyreFinder'
import { SectionReveal } from '@/components/motion/SectionReveal'
import { ProductGrid, type ProductItem } from '@/components/products/ProductGrid'
import { getProducts, getSettings } from '@/lib/content'
import { waLink } from '@/lib/whatsapp'
import type { Brand } from '@/payload-types'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Tyres & Rims in Wah Cantt & Islamabad — 90+ Brands | Zaman Tyre Trader',
  description:
    'Browse tyres and alloy rims from Yokohama, Dunlop, Michelin and 90+ brands. Passenger, SUV, performance and commercial sizes in stock at both branches.',
}

export default async function ProductsPage() {
  const [settings, products] = await Promise.all([getSettings(), getProducts()])
  const telHref = `tel:+${settings.whatsappNumber}`
  const waHref = waLink(settings.whatsappPrefill)

  const items: ProductItem[] = products.map((p) => ({
    id: p.id,
    name: p.name,
    brand: typeof p.brand === 'object' && p.brand !== null ? (p.brand as Brand).name : null,
    category: p.category,
    size: p.size ?? null,
    featured: p.featured ?? false,
  }))

  return (
    <main className="pt-24 md:pt-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionReveal>
          <h1 className="font-display max-w-2xl text-4xl font-bold uppercase md:text-5xl">
            Tyres &amp; <span className="text-accent">Rims</span>
          </h1>
          <p className="text-muted mt-4 max-w-xl">
            A sample of what&apos;s on our shelves — {settings.stats?.brands ?? 90}+ brands in
            stock across both branches. Every price is confirmed on WhatsApp before you drive in.
          </p>
        </SectionReveal>

        <SectionReveal className="mt-10">
          <TyreFinder />
        </SectionReveal>

        <div className="mt-14">
          <ProductGrid products={items} waHref={waHref} />
        </div>
      </div>

      <div className="mt-20">
        <CTABand
          phone={settings.phone}
          telHref={telHref}
          waHref={waHref}
          heading="Want it fitted today?"
          sub="Confirm stock on WhatsApp, drive in, and we'll have you back on the road within the hour."
        />
      </div>
    </main>
  )
}

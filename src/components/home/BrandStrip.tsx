import Image from 'next/image'

import { Marquee } from '@/components/motion/Marquee'
import type { Brand, Media } from '@/payload-types'

export function BrandStrip({ brands }: { brands: Brand[] }) {
  if (brands.length === 0) return null

  return (
    <section className="border-line border-y py-10" aria-label="Tyre brands we stock">
      <Marquee>
        {brands.map((brand) => {
          const logo = brand.logo as Media | null | undefined
          return logo?.url ? (
            <Image
              key={brand.id}
              src={logo.url}
              alt={logo.alt || `${brand.name} logo`}
              width={120}
              height={40}
              className="h-8 w-auto opacity-60 grayscale transition-opacity hover:opacity-100"
            />
          ) : (
            <span
              key={brand.id}
              className="font-display text-xl font-bold tracking-widest text-white/40 uppercase"
            >
              {brand.name}
            </span>
          )
        })}
      </Marquee>
      <p className="text-muted mt-6 text-center text-sm">
        …and 90 more, including imported &amp; Chinese options
      </p>
    </section>
  )
}

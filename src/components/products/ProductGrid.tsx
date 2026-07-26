'use client'

import { useMemo, useState } from 'react'

import { motion } from 'framer-motion'

import { WhatsAppIcon } from '@/components/icons'
import { formatTyreSize, productMessage, waLink } from '@/lib/whatsapp'

export type ProductItem = {
  id: number
  name: string
  brand: string | null
  category: string
  size: { width?: number | null; profile?: number | null; rim?: number | null } | null
  featured: boolean
}

const categories = [
  { value: 'all', label: 'All' },
  { value: 'passenger', label: 'Passenger' },
  { value: 'suv', label: 'SUV / 4x4' },
  { value: 'performance', label: 'Performance' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'rims', label: 'Rims' },
]

const sizeLabel = (p: ProductItem) => {
  const s = p.size
  if (s?.width && s?.profile && s?.rim) return formatTyreSize(s.width, s.profile, s.rim)
  if (s?.rim) return `${s.rim}"`
  return null
}

export function ProductGrid({ products, waHref }: { products: ProductItem[]; waHref: string }) {
  const [category, setCategory] = useState('all')
  const [brand, setBrand] = useState('all')

  const brandNames = useMemo(
    () => [...new Set(products.map((p) => p.brand).filter((b): b is string => !!b))].sort(),
    [products],
  )

  const filtered = products.filter(
    (p) =>
      (category === 'all' || p.category === category) &&
      (brand === 'all' || p.brand === brand),
  )

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((c) => (
          <button
            key={c.value}
            onClick={() => setCategory(c.value)}
            className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ${
              category === c.value
                ? 'border-accent bg-accent text-base'
                : 'border-line text-muted hover:border-accent/50 hover:text-white'
            }`}
          >
            {c.label}
          </button>
        ))}
        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          aria-label="Filter by brand"
          className="border-line bg-base-2 ml-auto min-h-11 rounded-full border px-4 text-sm text-white"
        >
          <option value="all">All brands</option>
          {brandNames.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="border-line bg-base-2 mt-8 rounded-2xl border p-10 text-center">
          <p className="font-display text-xl font-bold">Don&apos;t see your size or brand?</p>
          <p className="text-muted mx-auto mt-2 max-w-md text-sm">
            We stock 90+ brands — far more than this page shows. Message us what you drive and
            we&apos;ll send you options with prices.
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener"
            className="bg-whatsapp mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold text-white"
          >
            <WhatsAppIcon /> Ask on WhatsApp
          </a>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, i) => {
            const size = sizeLabel(product)
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.3) }}
                className="border-line bg-base-2 hover:shadow-glow hover:border-accent/40 flex flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    {product.brand && (
                      <p className="text-accent text-xs font-bold tracking-widest uppercase">
                        {product.brand}
                      </p>
                    )}
                    <h3 className="font-display mt-1 text-lg font-bold">{product.name}</h3>
                  </div>
                  {product.featured && (
                    <span className="bg-accent/10 text-accent rounded-full px-3 py-1 text-xs font-bold">
                      Popular
                    </span>
                  )}
                </div>
                {size && (
                  <p className="border-line text-muted mt-3 inline-block w-fit rounded-full border px-3 py-1 text-sm tabular-nums">
                    {size}
                  </p>
                )}
                <a
                  href={waLink(productMessage(`${product.brand ?? ''} ${product.name}`.trim(), size ?? undefined))}
                  target="_blank"
                  rel="noopener"
                  className="bg-whatsapp mt-5 flex min-h-11 items-center justify-center gap-2 rounded-xl text-sm font-bold text-white transition-all hover:brightness-110"
                >
                  <WhatsAppIcon /> Confirm Stock &amp; Price
                </a>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}

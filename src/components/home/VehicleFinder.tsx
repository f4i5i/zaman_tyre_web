'use client'

import { useMemo, useState } from 'react'

import { AnimatePresence, motion } from 'framer-motion'

import { WhatsAppIcon } from '@/components/icons'
import { vehicleMessage, waLink } from '@/lib/whatsapp'

export type VehicleItem = {
  id: number
  make: string
  model: string
  type: string
  sizes: { size: string; note?: string | null }[]
  tyreType: string
  terrain: string
  brands: string
  note?: string | null
}

const typeLabels: Record<string, string> = {
  hatchback: 'Hatchback',
  sedan: 'Sedan',
  crossover: 'Crossover',
  suv: 'SUV / 4x4',
  pickup: 'Pickup',
  jeep: 'Jeep / Off-road',
  van: 'Van',
  minitruck: 'Mini Truck',
}

export function VehicleFinder({ vehicles }: { vehicles: VehicleItem[] }) {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('all')

  const types = useMemo(
    () => ['all', ...new Set(vehicles.map((v) => v.type))],
    [vehicles],
  )

  const filtered = vehicles.filter((v) => {
    const matchesType = type === 'all' || v.type === type
    const q = query.trim().toLowerCase()
    const matchesQuery =
      q === '' || `${v.make} ${v.model}`.toLowerCase().includes(q)
    return matchesType && matchesQuery
  })

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your car — e.g. Corolla, Alto, Hilux…"
          aria-label="Search vehicles"
          className="border-line bg-base-2 placeholder:text-muted focus:border-accent min-h-12 flex-1 rounded-xl border px-4 text-sm text-white focus:outline-none"
        />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`min-h-10 rounded-full border px-3.5 text-xs font-semibold transition-colors sm:text-sm ${
              type === t
                ? 'border-accent bg-accent text-base'
                : 'border-line text-muted hover:border-accent/50 hover:text-white'
            }`}
          >
            {t === 'all' ? 'All Vehicles' : (typeLabels[t] ?? t)}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.slice(0, 12).map((v) => {
            const mainSize = v.sizes[0]?.size ?? ''
            return (
              <motion.div
                key={v.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="border-line bg-base-2 flex flex-col rounded-2xl border p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-muted text-xs font-semibold tracking-widest uppercase">
                      {v.make}
                    </p>
                    <h3 className="font-display text-lg font-bold">{v.model}</h3>
                  </div>
                  <span className="border-line text-muted rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase">
                    {typeLabels[v.type] ?? v.type}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {v.sizes.map((s) => (
                    <span
                      key={s.size}
                      className="bg-base border-line rounded-lg border px-2.5 py-1 font-mono text-xs text-white tabular-nums"
                      title={s.note ?? undefined}
                    >
                      {s.size}
                      {s.note && <span className="text-muted"> · {s.note}</span>}
                    </span>
                  ))}
                </div>

                <dl className="text-muted mt-3 space-y-1 text-xs leading-relaxed">
                  <div>
                    <dt className="text-accent inline font-semibold">Tyre type: </dt>
                    <dd className="inline">{v.tyreType}</dd>
                  </div>
                  <div>
                    <dt className="text-accent inline font-semibold">Best for: </dt>
                    <dd className="inline">{v.terrain}</dd>
                  </div>
                  <div>
                    <dt className="text-accent inline font-semibold">We recommend: </dt>
                    <dd className="inline">{v.brands}</dd>
                  </div>
                  {v.note && <div className="pt-1">{v.note}</div>}
                </dl>

                <a
                  href={waLink(vehicleMessage(v.make, v.model, mainSize))}
                  target="_blank"
                  rel="noopener"
                  className="bg-whatsapp mt-4 flex min-h-10 items-center justify-center gap-2 rounded-xl text-xs font-bold text-white transition-all hover:brightness-110"
                >
                  <WhatsAppIcon className="size-4" /> Get Prices for {v.model}
                </a>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="border-line bg-base-2 mt-6 rounded-2xl border p-8 text-center">
          <p className="font-semibold">We know your car — it&apos;s just not listed yet.</p>
          <p className="text-muted mx-auto mt-2 max-w-md text-sm">
            Message us the make and model (or a photo of the tyre sidewall) and we&apos;ll tell
            you the right size, options and prices.
          </p>
          <a
            href={waLink(`Hi Zaman Tyre Trader, I drive a ${query || '___'}. Which tyres do you recommend?`)}
            target="_blank"
            rel="noopener"
            className="bg-whatsapp mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold text-white"
          >
            <WhatsAppIcon /> Ask About My Car
          </a>
        </div>
      )}

      {filtered.length > 12 && (
        <p className="text-muted mt-4 text-center text-xs">
          Showing 12 of {filtered.length} — keep typing to narrow it down.
        </p>
      )}

      <p className="text-muted mt-6 text-center text-xs">
        Factory sizes shown — always confirm against the sticker inside your driver&apos;s door
        or your current tyre&apos;s sidewall. Unsure? WhatsApp us a photo.
      </p>
    </div>
  )
}

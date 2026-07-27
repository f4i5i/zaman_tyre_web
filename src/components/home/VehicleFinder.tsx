'use client'

import { useMemo, useState } from 'react'

import { AnimatePresence, motion } from 'framer-motion'

import { WhatsAppIcon } from '@/components/icons'
import { useLang, type DictKey } from '@/lib/i18n'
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

// Urdu for the recurring CMS field values. Unknown values (admin-added)
// fall back to English.
const valueUrdu: Record<string, string> = {
  'Eco / City': 'ایکو / سٹی',
  'Eco / Touring': 'ایکو / ٹورنگ',
  'Touring / Comfort': 'ٹورنگ / آرام دہ',
  Touring: 'ٹورنگ',
  'Touring / Performance': 'ٹورنگ / پرفارمنس',
  'Light Truck (reinforced)': 'لائٹ ٹرک (مضبوط ساخت)',
  'All-Terrain (A/T)': 'آل ٹیرین (A/T)',
  'Highway (H/T) or A/T': 'ہائی وے (H/T) یا A/T',
  'Highway Touring (H/T)': 'ہائی وے ٹورنگ (H/T)',
  'A/T or Mud-Terrain (M/T)': 'A/T یا مڈ ٹیرین (M/T)',
  'City driving': 'شہر کی ڈرائیونگ',
  'City & motorway': 'شہر اور موٹروے',
  'City loads & rough lanes': 'شہری لوڈنگ اور کچی گلیاں',
  'Loading & rough roads': 'لوڈنگ اور خراب سڑکیں',
  'Mixed on/off-road': 'ملی جلی آن/آف روڈ ڈرائیونگ',
  'Highway + off-road & loads': 'ہائی وے + آف روڈ اور لوڈنگ',
  'Mostly city → H/T; northern trips → A/T': 'زیادہ تر شہر → H/T؛ شمالی علاقوں کے سفر → A/T',
  'City comfort or mixed terrain': 'شہری آرام یا ملا جلا راستہ',
  'Executive city use or expedition': 'ایگزیکٹو شہری استعمال یا لمبا سفر',
  'City & family trips': 'شہر اور فیملی ٹرپس',
  'Serious off-road': 'سخت آف روڈ',
  'Family & cargo use': 'فیملی اور سامان، دونوں کے لیے',
  'Light car — even budget tyres last long if balanced properly.':
    'ہلکی گاڑی — بیلنسنگ ٹھیک ہو تو سستے ٹائر بھی خوب چلتے ہیں۔',
  'Always use 6PR-rated tyres — passenger tyres fail under load.':
    'ہمیشہ 6PR ریٹنگ والے ٹائر لگوائیں — پسنجر ٹائر وزن کے نیچے فیل ہو جاتے ہیں۔',
}

const typeKeys: Record<string, DictKey> = {
  hatchback: 'vf.hatchback',
  sedan: 'vf.sedan',
  crossover: 'vf.crossover',
  suv: 'vf.suv',
  pickup: 'vf.pickup',
  jeep: 'vf.jeep',
  van: 'vf.van',
  minitruck: 'vf.minitruck',
}

export function VehicleFinder({ vehicles }: { vehicles: VehicleItem[] }) {
  const { t, lang } = useLang()
  const loc = (value: string) => (lang === 'ur' ? (valueUrdu[value] ?? value) : value)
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
          placeholder={t('vf.searchPlaceholder')}
          aria-label="Search vehicles"
          className="border-line bg-base-2 placeholder:text-muted focus:border-accent min-h-12 flex-1 rounded-xl border px-4 text-sm text-white focus:outline-none"
        />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {types.map((ty) => (
          <button
            key={ty}
            onClick={() => setType(ty)}
            className={`min-h-10 rounded-full border px-3.5 text-xs font-semibold transition-colors sm:text-sm ${
              type === ty
                ? 'border-accent bg-accent text-base'
                : 'border-line text-muted hover:border-accent/50 hover:text-white'
            }`}
          >
            {ty === 'all' ? t('vf.all') : typeKeys[ty] ? t(typeKeys[ty]) : ty}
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
                    {typeKeys[v.type] ? t(typeKeys[v.type]) : v.type}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {v.sizes.map((s) => (
                    <span
                      key={s.size}
                      dir="ltr"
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
                    <dt className="text-accent inline font-semibold">{t('vf.tyreType')} </dt>
                    <dd className="inline">{loc(v.tyreType)}</dd>
                  </div>
                  <div>
                    <dt className="text-accent inline font-semibold">{t('vf.bestFor')} </dt>
                    <dd className="inline">{loc(v.terrain)}</dd>
                  </div>
                  <div>
                    <dt className="text-accent inline font-semibold">{t('vf.recommend')} </dt>
                    <dd className="inline">{v.brands}</dd>
                  </div>
                  {v.note && <div className="pt-1">{loc(v.note)}</div>}
                </dl>

                <a
                  href={waLink(vehicleMessage(v.make, v.model, mainSize))}
                  target="_blank"
                  rel="noopener"
                  className="bg-whatsapp mt-4 flex min-h-10 items-center justify-center gap-2 rounded-xl text-xs font-bold text-white transition-all hover:brightness-110"
                >
                  <WhatsAppIcon className="size-4" /> {v.model} — {t('vf.getPrices')}
                </a>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="border-line bg-base-2 mt-6 rounded-2xl border p-8 text-center">
          <p className="font-semibold">{t('vf.emptyTitle')}</p>
          <p className="text-muted mx-auto mt-2 max-w-md text-sm">{t('vf.emptySub')}</p>
          <a
            href={waLink(`Hi Zaman Tyre Trader, I drive a ${query || '___'}. Which tyres do you recommend?`)}
            target="_blank"
            rel="noopener"
            className="bg-whatsapp mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold text-white"
          >
            <WhatsAppIcon /> {t('vf.askWa')}
          </a>
        </div>
      )}

      {filtered.length > 12 && (
        <p className="text-muted mt-4 text-center text-xs">{t('vf.keepTyping')}</p>
      )}

      <p className="text-muted mt-6 text-center text-xs">{t('vf.disclaimer')}</p>
    </div>
  )
}

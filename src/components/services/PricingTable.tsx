'use client'

import { useLang } from '@/lib/i18n'
import type { BilingualService } from '@/lib/content'

const headers = {
  service: { en: 'Service', ur: 'سروس' },
  duration: { en: 'Duration', ur: 'دورانیہ' },
  price: { en: 'Price', ur: 'قیمت' },
}

export function PricingTable({ services }: { services: BilingualService[] }) {
  const { lang } = useLang()

  return (
    <div className="border-line mt-6 overflow-x-auto rounded-2xl border">
      <table className="w-full min-w-[36rem] text-start text-sm">
        <thead className="bg-base-2 text-muted uppercase">
          <tr>
            <th className="text-start px-5 py-3.5 font-semibold">{headers.service[lang]}</th>
            <th className="text-start px-5 py-3.5 font-semibold">{headers.duration[lang]}</th>
            <th className="text-start px-5 py-3.5 font-semibold">{headers.price[lang]}</th>
          </tr>
        </thead>
        <tbody>
          {services.map((s) => (
            <tr key={s.id} className="border-line border-t">
              <td className="px-5 py-3.5 font-semibold text-white">{s.title[lang]}</td>
              <td className="text-muted px-5 py-3.5">{s.duration[lang]}</td>
              <td className="text-accent px-5 py-3.5 font-semibold" dir="ltr">
                {s.priceRange}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

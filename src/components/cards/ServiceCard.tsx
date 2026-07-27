'use client'

import Link from 'next/link'

import { ArrowRightIcon } from '@/components/icons'
import { ServiceIcon } from '@/components/ServiceIcon'
import { useLang } from '@/lib/i18n'
import type { BilingualService } from '@/lib/content'

export function ServiceCard({ service }: { service: BilingualService }) {
  const { lang } = useLang()

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group border-line bg-base-2 hover:shadow-glow hover:border-accent/40 block rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="text-accent">
        <ServiceIcon icon={service.icon} />
      </div>
      <h3 className="font-display mt-4 text-xl font-bold">{service.title[lang]}</h3>
      <ul className="text-muted mt-3 space-y-1.5 text-sm">
        {service.bullets[lang].map((text) => (
          <li key={text} className="flex items-start gap-2">
            <span className="bg-accent mt-1.5 size-1.5 shrink-0 rounded-full" />
            {text}
          </li>
        ))}
      </ul>
      <div className="border-line mt-5 flex items-center justify-between border-t pt-4">
        <span className="text-sm font-semibold text-white" dir="ltr">
          {service.priceRange}
        </span>
        <span className="text-accent flex items-center gap-1 text-sm font-semibold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {lang === 'ur' ? 'تفصیل' : 'Details'} <ArrowRightIcon className="size-4 rtl:rotate-180" />
        </span>
      </div>
    </Link>
  )
}

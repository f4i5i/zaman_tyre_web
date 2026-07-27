'use client'

import { PhoneIcon, WhatsAppIcon } from '@/components/icons'
import { ButtonLink } from '@/components/ui/Button'
import { useLang } from '@/lib/i18n'

type Props = {
  phone: string
  telHref: string
  waHref: string
  heading?: string
  sub?: string
}

// Custom heading/sub (used on inner pages) stay as passed; the default
// homepage copy is translated.
export function CTABand({ phone, telHref, waHref, heading, sub }: Props) {
  const { t } = useLang()

  return (
    <section className="tread-bg border-line relative overflow-hidden border-y">
      <div className="bg-accent/10 pointer-events-none absolute top-1/2 left-1/2 size-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-16 text-center md:px-6">
        <h2 className="font-display text-3xl font-bold uppercase md:text-4xl">
          {heading ?? t('band.heading')}
        </h2>
        <p className="text-muted max-w-md">{sub ?? t('band.sub')}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink variant="whatsapp" href={waHref} target="_blank" rel="noopener">
            <WhatsAppIcon /> {t('cta.whatsappUs')}
          </ButtonLink>
          <ButtonLink variant="accent" href={telHref}>
            <PhoneIcon /> {t('cta.call')} {phone}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

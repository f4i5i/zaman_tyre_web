'use client'

import { PhoneIcon, WhatsAppIcon } from '@/components/icons'
import { ButtonLink } from '@/components/ui/Button'
import { useLang, type DictKey } from '@/lib/i18n'

type Props = {
  phone: string
  telHref: string
  waHref: string
  /** Plain string (stays as passed, e.g. dynamic titles) or a dictionary key */
  heading?: string
  sub?: string
  headingKey?: DictKey
  subKey?: DictKey
}

export function CTABand({ phone, telHref, waHref, heading, sub, headingKey, subKey }: Props) {
  const { t } = useLang()
  const headingText = headingKey ? t(headingKey) : (heading ?? t('band.heading'))
  const subText = subKey ? t(subKey) : (sub ?? t('band.sub'))

  return (
    <section className="tread-bg border-line relative overflow-hidden border-y">
      <div className="bg-accent/10 pointer-events-none absolute top-1/2 left-1/2 size-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-16 text-center md:px-6">
        <h2 className="font-display text-3xl font-bold uppercase md:text-4xl">{headingText}</h2>
        <p className="text-muted max-w-md">{subText}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink variant="whatsapp" href={waHref} target="_blank" rel="noopener">
            <WhatsAppIcon /> {t('cta.whatsappUs')}
          </ButtonLink>
          <ButtonLink variant="accent" href={telHref}>
            <PhoneIcon /> {t('cta.call')} <span dir="ltr">{phone}</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

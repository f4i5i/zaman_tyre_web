'use client'

import { PhoneIcon, WhatsAppIcon } from '@/components/icons'
import { useLang } from '@/lib/i18n'

type Props = {
  telHref: string
  waHref: string
}

// Fixed bottom conversion bar, mobile only. The site layout adds matching
// bottom padding so content never hides behind it.
export function MobileCTABar({ telHref, waHref }: Props) {
  const { t } = useLang()

  return (
    <div className="border-line bg-base-2/95 fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t backdrop-blur-md md:hidden">
      <a
        href={telHref}
        className="flex min-h-14 items-center justify-center gap-2 text-sm font-bold text-white"
      >
        <PhoneIcon className="text-accent size-5" /> {t('cta.callNow')}
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noopener"
        className="bg-whatsapp flex min-h-14 items-center justify-center gap-2 text-sm font-bold text-white"
      >
        <WhatsAppIcon className="size-5" /> {t('cta.whatsapp')}
      </a>
    </div>
  )
}

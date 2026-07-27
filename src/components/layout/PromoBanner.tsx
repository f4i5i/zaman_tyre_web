'use client'

import { useState, useSyncExternalStore } from 'react'

import { CloseIcon } from '@/components/icons'
import { useLang } from '@/lib/i18n'

type Props = {
  textEn: string
  textUr: string
}

// Standard isHydrated idiom: false during SSR/hydration, true after.
const emptySubscribe = () => () => {}
const useHydrated = () => useSyncExternalStore(emptySubscribe, () => true, () => false)

// Admin-editable announcement strip. Dismissal is remembered per promo text
// for the session, so a new promo shows again.
export function PromoBanner({ textEn, textUr }: Props) {
  const { lang } = useLang()
  const hydrated = useHydrated()
  const [dismissed, setDismissed] = useState(false)
  const storageKey = `zaman-promo-${textEn.slice(0, 40)}`

  const text = lang === 'ur' && textUr ? textUr : textEn
  if (!hydrated || !text) return null
  if (dismissed || sessionStorage.getItem(storageKey) === '1') return null

  return (
    <div className="bg-accent text-base relative z-40 mt-16 md:mt-20">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-10 py-2.5 text-center text-sm font-bold">
        {text}
        <button
          type="button"
          aria-label="Dismiss announcement"
          onClick={() => {
            sessionStorage.setItem(storageKey, '1')
            setDismissed(true)
          }}
          className="absolute end-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full hover:bg-black/10"
        >
          <CloseIcon className="size-4" />
        </button>
      </div>
    </div>
  )
}

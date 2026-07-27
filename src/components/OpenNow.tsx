'use client'

import { useSyncExternalStore } from 'react'

import { useLang } from '@/lib/i18n'

const OPEN_HOUR = 9
const CLOSE_HOUR = 21

const getSnapshot = () => {
  const hour = Number(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Karachi',
      hour: 'numeric',
      hour12: false,
    }).format(new Date()),
  )
  return hour >= OPEN_HOUR && hour < CLOSE_HOUR ? 'open' : 'closed'
}

// Re-check the clock every minute.
const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 60_000)
  return () => clearInterval(timer)
}

const getServerSnapshot = () => 'unknown'

// Live open/closed pill computed from Pakistan time. The server renders
// nothing ('unknown') so markup never disagrees with the client's clock.
export function OpenNow({ className = '' }: { className?: string }) {
  const { t } = useLang()
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  if (state === 'unknown') return null
  const open = state === 'open'

  return (
    <span className={`flex items-center gap-2 text-xs font-semibold whitespace-nowrap ${className}`}>
      <span className="relative flex size-2">
        {open && (
          <span className="bg-whatsapp absolute inline-flex size-full animate-ping rounded-full opacity-60" />
        )}
        <span
          className={`relative inline-flex size-2 rounded-full ${open ? 'bg-whatsapp' : 'bg-red-500'}`}
        />
      </span>
      {open ? t('open.now') : t('open.closed')}
    </span>
  )
}

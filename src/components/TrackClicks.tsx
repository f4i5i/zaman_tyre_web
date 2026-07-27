'use client'

import { useEffect } from 'react'

// One global listener instead of instrumenting every CTA: any tap on a
// wa.me or tel: link is recorded via sendBeacon (survives navigation).
export function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest?.('a[href]')
      if (!anchor) return
      const href = anchor.getAttribute('href') ?? ''
      const type = href.includes('wa.me/') ? 'whatsapp' : href.startsWith('tel:') ? 'call' : null
      if (!type) return
      const data = JSON.stringify({ type, path: window.location.pathname })
      navigator.sendBeacon?.('/api/track', new Blob([data], { type: 'application/json' }))
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [])

  return null
}

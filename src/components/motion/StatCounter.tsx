'use client'

import { useEffect, useRef, useState } from 'react'

import { animate, useInView, useReducedMotion } from 'framer-motion'

import { useLang, type DictKey } from '@/lib/i18n'

type Props = {
  to: number
  suffix?: string
  label: DictKey
}

export function StatCounter({ to, suffix = '', label }: Props) {
  const { t } = useLang()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reducedMotion = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView || reducedMotion) return
    const controls = animate(0, to, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reducedMotion, to])

  // Reduced-motion users see the final number immediately, no animation state.
  const display = reducedMotion ? to : value

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-accent text-5xl font-bold tabular-nums md:text-6xl">
        {display}
        {suffix}
      </div>
      <div className="text-muted mt-2 text-sm tracking-wide uppercase">{t(label)}</div>
    </div>
  )
}

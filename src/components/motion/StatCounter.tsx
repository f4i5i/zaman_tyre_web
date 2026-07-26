'use client'

import { useEffect, useRef, useState } from 'react'

import { animate, useInView, useReducedMotion } from 'framer-motion'

type Props = {
  to: number
  suffix?: string
  label: string
}

export function StatCounter({ to, suffix = '', label }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reducedMotion = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reducedMotion) {
      setValue(to)
      return
    }
    const controls = animate(0, to, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reducedMotion, to])

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-accent text-5xl font-bold tabular-nums md:text-6xl">
        {value}
        {suffix}
      </div>
      <div className="text-muted mt-2 text-sm tracking-wide uppercase">{label}</div>
    </div>
  )
}

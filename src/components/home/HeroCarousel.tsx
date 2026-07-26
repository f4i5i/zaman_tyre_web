'use client'

import { useEffect, useState } from 'react'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'

export type HeroSlide = { url: string; alt: string }

const INTERVAL_MS = 5000

// Full-bleed crossfading background carousel behind the hero content.
// Reduced-motion users get the first slide as a static image.
export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || slides.length < 2) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS)
    return () => clearInterval(timer)
  }, [reducedMotion, slides.length])

  if (slides.length === 0) return null
  const visible = reducedMotion ? [slides[0]] : [slides[index]]

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {visible.map((slide) => (
          <motion.div
            key={slide.url}
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: reducedMotion ? 1 : 1.08 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.2, ease: 'easeInOut' },
              scale: { duration: INTERVAL_MS / 1000 + 1.5, ease: 'linear' },
            }}
            className="absolute inset-0"
          >
            <Image
              src={slide.url}
              alt={slide.alt}
              fill
              priority={slide.url === slides[0].url}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Readability overlays: dark wash + bottom fade into the page background */}
      <div className="bg-base/70 absolute inset-0" />
      <div className="from-base absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t to-transparent" />

      {/* Slide dots */}
      {!reducedMotion && slides.length > 1 && (
        <div className="pointer-events-auto absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.url}
              onClick={() => setIndex(i)}
              aria-label={`Show slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? 'bg-accent w-6' : 'w-1.5 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

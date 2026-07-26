'use client'

import { motion, useReducedMotion } from 'framer-motion'

import { HeroCarousel, type HeroSlide } from '@/components/home/HeroCarousel'
import { MapPinIcon, PhoneIcon, WhatsAppIcon } from '@/components/icons'
import { ButtonLink } from '@/components/ui/Button'

type Props = {
  phone: string
  telHref: string
  waHref: string
  directionsHref: string
  stats: { brands: number; years: number; branches: number }
  slides?: HeroSlide[]
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

export function Hero({ phone, telHref, waHref, directionsHref, stats, slides = [] }: Props) {
  const reducedMotion = useReducedMotion()

  return (
    <section className="tread-bg relative flex min-h-[92svh] items-center overflow-hidden">
      <HeroCarousel slides={slides} />

      {/* Yellow glow accents */}
      <div className="bg-accent/10 pointer-events-none absolute -top-32 -right-32 size-[28rem] rounded-full blur-[120px]" />
      <div className="bg-accent/5 pointer-events-none absolute -bottom-40 -left-24 size-96 rounded-full blur-[100px]" />

      <motion.div
        className="relative mx-auto w-full max-w-6xl px-4 pt-28 pb-16 md:px-6"
        variants={container}
        initial={reducedMotion ? false : 'hidden'}
        animate="show"
      >
        <motion.p variants={item} className="text-accent text-sm font-bold tracking-[0.2em] uppercase">
          20+ Years of Trust on the Road
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display mt-4 max-w-3xl text-4xl leading-[1.05] font-bold uppercase sm:text-5xl md:text-6xl"
        >
          Tyre Shop in Wah Cantt &amp; <span className="text-accent">B-17 Islamabad</span>
        </motion.h1>

        <motion.p variants={item} className="text-muted mt-5 max-w-xl text-base md:text-lg">
          {stats.brands}+ brands in stock. Fitting, 3D alignment &amp; balancing while you wait.
          Open daily 9am–9pm.
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
          <ButtonLink variant="whatsapp" href={waHref} target="_blank" rel="noopener">
            <WhatsAppIcon /> WhatsApp Your Tyre Size
          </ButtonLink>
          <ButtonLink variant="accent" href={telHref}>
            <PhoneIcon /> Call {phone}
          </ButtonLink>
          <ButtonLink variant="outline" href={directionsHref} target="_blank" rel="noopener">
            <MapPinIcon /> Get Directions
          </ButtonLink>
        </motion.div>

        <motion.div variants={item} className="text-muted mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {[
            `${stats.years}+ years experience`,
            `${stats.branches} branches`,
            `${stats.brands}+ tyre brands`,
          ].map((chip) => (
            <span key={chip} className="flex items-center gap-2">
              <span className="bg-accent size-1.5 rounded-full" /> {chip}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

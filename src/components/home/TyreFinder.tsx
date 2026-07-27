'use client'

import { useState } from 'react'

import { AnimatePresence, motion } from 'framer-motion'

import { WhatsAppIcon } from '@/components/icons'
import { useLang } from '@/lib/i18n'
import { formatTyreSize, tyreSizeMessage, waLink } from '@/lib/whatsapp'

const WIDTHS = Array.from({ length: 17 }, (_, i) => 155 + i * 10) // 155–315
const PROFILES = Array.from({ length: 11 }, (_, i) => 30 + i * 5) // 30–80
const RIMS = Array.from({ length: 11 }, (_, i) => 12 + i) // 12–22

const steps = ['Width', 'Profile', 'Rim Size'] as const

export function TyreFinder() {
  const { t } = useLang()
  const [step, setStep] = useState(0)
  const [width, setWidth] = useState<number | null>(null)
  const [profile, setProfile] = useState<number | null>(null)
  const [rim, setRim] = useState<number | null>(null)

  const values = [width, profile, rim]
  const options = [WIDTHS, PROFILES, RIMS]
  const setters = [setWidth, setProfile, setRim]

  const pick = (value: number) => {
    setters[step](value)
    if (step < 2) setStep(step + 1)
  }

  const complete = width !== null && profile !== null && rim !== null

  const preview = (
    <span className="font-display text-accent tabular-nums">
      {width ?? '---'}/{profile ?? '--'}R{rim ?? '--'}
    </span>
  )

  return (
    <div className="border-line bg-base-2 rounded-2xl border p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-xl font-bold uppercase md:text-2xl">
          {t('sec.findSizePre')}
          <span className="text-accent">{t('sec.findSizeHl')}</span>
        </h3>
        <div className="text-lg md:text-xl">{preview}</div>
      </div>
      <p className="text-muted mt-1 text-sm">
        Printed on your tyre sidewall, e.g. 195/65R15 — pick each number below.
      </p>

      {/* Step tabs */}
      <div className="mt-6 flex gap-2" role="tablist" aria-label="Tyre size steps">
        {steps.map((label, i) => (
          <button
            key={label}
            role="tab"
            aria-selected={step === i}
            onClick={() => setStep(i)}
            className={`min-h-11 flex-1 rounded-lg border text-sm font-semibold transition-colors ${
              step === i
                ? 'border-accent text-accent'
                : values[i] !== null
                  ? 'border-line text-white'
                  : 'border-line text-muted'
            }`}
          >
            {values[i] !== null ? `${label}: ${values[i]}` : label}
          </button>
        ))}
      </div>

      {/* Options for the active step */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.2 }}
          className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6"
        >
          {options[step].map((value) => (
            <button
              key={value}
              onClick={() => pick(value)}
              className={`min-h-11 rounded-lg border text-sm tabular-nums transition-colors ${
                values[step] === value
                  ? 'border-accent bg-accent text-base font-bold'
                  : 'border-line hover:border-accent/50 text-white'
              }`}
            >
              {value}
            </button>
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="mt-6">
        {complete ? (
          <a
            href={waLink(tyreSizeMessage(width, profile, rim))}
            target="_blank"
            rel="noopener"
            className="bg-whatsapp flex min-h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold text-white transition-all hover:brightness-110"
          >
            <WhatsAppIcon /> Check Availability for {formatTyreSize(width, profile, rim)}
          </a>
        ) : (
          <p className="text-muted text-center text-sm">
            Select all three numbers to check stock on WhatsApp
          </p>
        )}
      </div>
    </div>
  )
}

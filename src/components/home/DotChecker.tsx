'use client'

import { useState } from 'react'

import { AnimatePresence, motion } from 'framer-motion'

import { useLang } from '@/lib/i18n'

type Result =
  | { kind: 'invalid' }
  | { kind: 'future' }
  | { kind: 'ok'; week: number; year: number; months: number; verdict: 'fresh' | 'ok' | 'old' }

const check = (code: string): Result => {
  if (!/^\d{4}$/.test(code)) return { kind: 'invalid' }
  const week = Number(code.slice(0, 2))
  const year = 2000 + Number(code.slice(2))
  if (week < 1 || week > 53) return { kind: 'invalid' }

  const made = new Date(year, 0, 1 + (week - 1) * 7)
  const now = new Date()
  if (made > now) return { kind: 'future' }

  const months = Math.floor((now.getTime() - made.getTime()) / (1000 * 60 * 60 * 24 * 30.44))
  const verdict = months < 36 ? 'fresh' : months <= 60 ? 'ok' : 'old'
  return { kind: 'ok', week, year, months, verdict }
}

const verdictStyles = {
  fresh: 'border-whatsapp/40 bg-whatsapp/10 text-whatsapp',
  ok: 'border-accent/40 bg-accent/10 text-accent',
  old: 'border-red-500/40 bg-red-500/10 text-red-400',
} as const

export function DotChecker() {
  const { t } = useLang()
  const [code, setCode] = useState('')
  const [result, setResult] = useState<Result | null>(null)

  return (
    <div className="border-line bg-base-2 mx-auto mt-10 max-w-3xl rounded-2xl border p-6 md:p-8">
      <h3 className="font-display text-xl font-bold uppercase md:text-2xl">
        {t('dot.title')}
      </h3>
      <p className="text-muted mt-1 text-sm">{t('dot.sub')}</p>

      <form
        className="mt-5 flex flex-wrap gap-3"
        onSubmit={(e) => {
          e.preventDefault()
          setResult(check(code))
        }}
      >
        <div className="border-line bg-base focus-within:border-accent flex min-h-12 min-w-52 flex-1 items-center rounded-xl border px-4" dir="ltr">
          <span className="text-muted font-mono text-sm">DOT&nbsp;···&nbsp;</span>
          <input
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
            inputMode="numeric"
            placeholder={t('dot.placeholder')}
            aria-label="DOT date code"
            className="placeholder:text-muted w-full bg-transparent font-mono text-lg text-white tabular-nums focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="bg-accent text-base shadow-glow min-h-12 rounded-xl px-5 text-sm font-bold transition-all hover:brightness-110"
        >
          {t('dot.check')}
        </button>
      </form>

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key={JSON.stringify(result)}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-4"
          >
            {result.kind === 'invalid' && (
              <p className="text-muted text-sm">{t('dot.invalid')}</p>
            )}
            {result.kind === 'future' && (
              <p className="text-muted text-sm">{t('dot.future')}</p>
            )}
            {result.kind === 'ok' && (
              <div className={`rounded-xl border p-4 text-sm ${verdictStyles[result.verdict]}`}>
                <p className="font-semibold">
                  {t('dot.madeIn')} {result.week} {t('dot.of')} {result.year} ·{' '}
                  {t('dot.ageIs')}{' '}
                  {result.months >= 12
                    ? `${Math.floor(result.months / 12)} ${t('dot.years')} ${result.months % 12} ${t('dot.months')}`
                    : `${result.months} ${t('dot.months')}`}
                </p>
                <p className="mt-1.5 text-white/90">
                  {result.verdict === 'fresh' && t('dot.freshVerdict')}
                  {result.verdict === 'ok' && t('dot.okVerdict')}
                  {result.verdict === 'old' && t('dot.oldVerdict')}
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

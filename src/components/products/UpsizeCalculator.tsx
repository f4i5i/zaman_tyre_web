'use client'

import { useMemo, useState } from 'react'

import { WhatsAppIcon } from '@/components/icons'
import { useLang } from '@/lib/i18n'
import { formatTyreSize, waLink } from '@/lib/whatsapp'

const WIDTHS = Array.from({ length: 17 }, (_, i) => 155 + i * 10)
const PROFILES = Array.from({ length: 11 }, (_, i) => 30 + i * 5)
const RIMS = Array.from({ length: 11 }, (_, i) => 12 + i)

// Overall wheel diameter in mm for a W/P/R tyre size.
const diameter = (w: number, p: number, r: number) => r * 25.4 + (2 * w * p) / 100

const selectClass =
  'min-h-11 rounded-xl border border-line bg-base px-3 text-sm text-white focus:border-accent focus:outline-none'

export function UpsizeCalculator() {
  const { t, lang } = useLang()
  const [width, setWidth] = useState(195)
  const [profile, setProfile] = useState(65)
  const [rim, setRim] = useState(15)
  const [targetRim, setTargetRim] = useState(17)

  const matches = useMemo(() => {
    const original = diameter(width, profile, rim)
    const candidates: { w: number; p: number; diffPct: number }[] = []
    for (const w of WIDTHS) {
      for (const p of PROFILES) {
        const diffPct = ((diameter(w, p, targetRim) - original) / original) * 100
        if (Math.abs(diffPct) <= 2) candidates.push({ w, p, diffPct })
      }
    }
    return candidates.sort((a, b) => Math.abs(a.diffPct) - Math.abs(b.diffPct)).slice(0, 3)
  }, [width, profile, rim, targetRim])

  const currentSize = formatTyreSize(width, profile, rim)
  const best = matches[0]

  const waMessage = best
    ? `Hi Zaman Tyre Trader, I want to upsize from ${currentSize} to ${targetRim}" rims. Recommended size ${formatTyreSize(best.w, best.p, targetRim)} — what are my rim + tyre options and prices?`
    : `Hi Zaman Tyre Trader, I want to upsize from ${currentSize} to ${targetRim}" rims. What do you recommend?`

  return (
    <div className="border-line bg-base-2 rounded-2xl border p-6 md:p-8">
      <h2 className="font-display text-xl font-bold uppercase md:text-2xl">{t('up.title')}</h2>
      <p className="text-muted mt-1 text-sm">{t('up.sub')}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-1.5 text-sm font-semibold">{t('up.current')}</p>
          <div className="flex flex-wrap gap-2" dir="ltr">
            <select value={width} onChange={(e) => setWidth(Number(e.target.value))} aria-label="Width" className={selectClass}>
              {WIDTHS.map((w) => (
                <option key={w} value={w}>{w}</option>
              ))}
            </select>
            <select value={profile} onChange={(e) => setProfile(Number(e.target.value))} aria-label="Profile" className={selectClass}>
              {PROFILES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <select value={rim} onChange={(e) => setRim(Number(e.target.value))} aria-label="Rim" className={selectClass}>
              {RIMS.map((r) => (
                <option key={r} value={r}>R{r}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <p className="mb-1.5 text-sm font-semibold">{t('up.targetRim')}</p>
          <select
            value={targetRim}
            onChange={(e) => setTargetRim(Number(e.target.value))}
            aria-label="Target rim"
            className={`${selectClass} w-full`}
            dir="ltr"
          >
            {RIMS.map((r) => (
              <option key={r} value={r}>{r}&quot;</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6">
        {matches.length === 0 ? (
          <p className="text-muted text-sm">{t('up.noResults')}</p>
        ) : (
          <>
            <p className="text-muted text-sm">
              {t('up.results')} <span dir="ltr" className="text-accent font-mono">{currentSize}</span> → <span dir="ltr" className="text-accent font-mono">{targetRim}&quot;</span>:
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {matches.map((m, i) => (
                <div
                  key={`${m.w}-${m.p}`}
                  className={`rounded-xl border p-3 text-center ${
                    i === 0 ? 'border-accent bg-accent/10' : 'border-line bg-base'
                  }`}
                >
                  <p className="font-mono text-lg font-bold text-white" dir="ltr">
                    {formatTyreSize(m.w, m.p, targetRim)}
                  </p>
                  <p className={`mt-1 text-xs ${i === 0 ? 'text-accent' : 'text-muted'}`} dir={lang === 'ur' ? 'rtl' : 'ltr'}>
                    {Math.abs(m.diffPct) < 0.5
                      ? t('up.perfect')
                      : `${m.diffPct > 0 ? '+' : ''}${m.diffPct.toFixed(1)}% ${t('up.diff')}`}
                  </p>
                </div>
              ))}
            </div>
            <a
              href={waLink(waMessage)}
              target="_blank"
              rel="noopener"
              className="bg-whatsapp mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold text-white transition-all hover:brightness-110"
            >
              <WhatsAppIcon /> {t('up.cta')}
            </a>
          </>
        )}
      </div>
    </div>
  )
}

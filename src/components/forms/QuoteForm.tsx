'use client'

import { useState, type FormEvent } from 'react'

import { WhatsAppIcon } from '@/components/icons'
import { useLang } from '@/lib/i18n'
import { quoteSchema } from '@/lib/quote-schema'
import { waLink } from '@/lib/whatsapp'

type Status = 'idle' | 'submitting' | 'success' | 'error'
type FieldErrors = Partial<Record<'fullName' | 'phone' | 'email' | 'service' | 'message', string[]>>

const inputClass =
  'w-full min-h-11 rounded-xl border border-line bg-base px-4 py-2.5 text-sm text-white placeholder:text-muted focus:border-accent focus:outline-none'

export function QuoteForm({ services }: { services: string[] }) {
  const { t } = useLang()
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [serverError, setServerError] = useState('')
  const [waContinue, setWaContinue] = useState('')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>

    const parsed = quoteSchema.safeParse(data)
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors as FieldErrors)
      return
    }
    setErrors({})
    setStatus('submitting')
    setServerError('')

    const { fullName, service, message } = parsed.data
    const continueMsg = `Hi Zaman Tyre Trader, I just sent a quote request from the website.\nName: ${fullName}\nService: ${service}\n${message}`
    setWaContinue(waLink(continueMsg))

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      })
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null
        throw new Error(body?.error ?? 'Something went wrong')
      }
      setStatus('success')
      form.reset()
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Something went wrong')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="border-line bg-base-2 rounded-2xl border p-8 text-center">
        <p className="font-display text-accent text-2xl font-bold">{t('form.successTitle')}</p>
        <p className="text-muted mx-auto mt-2 max-w-sm text-sm">{t('form.successSub')}</p>
        <a
          href={waContinue}
          target="_blank"
          rel="noopener"
          className="bg-whatsapp mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl px-6 text-sm font-bold text-white"
        >
          <WhatsAppIcon /> {t('form.continueWa')}
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {/* Honeypot — hidden from humans, filled by naive bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-1.5 block text-sm font-semibold">
            {t('form.fullName')} <span className="text-accent">*</span>
          </label>
          <input id="fullName" name="fullName" required className={inputClass} placeholder="Your name" />
          {errors.fullName && <p className="text-accent mt-1 text-xs">{errors.fullName[0]}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">
            {t('form.phone')} <span className="text-accent">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className={inputClass}
            placeholder="0300 1234567"
          />
          {errors.phone && <p className="text-accent mt-1 text-xs">{errors.phone[0]}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">
            {t('form.email')} <span className="text-muted font-normal">{t('form.optional')}</span>
          </label>
          <input id="email" name="email" type="email" className={inputClass} placeholder="you@email.com" />
          {errors.email && <p className="text-accent mt-1 text-xs">{errors.email[0]}</p>}
        </div>
        <div>
          <label htmlFor="service" className="mb-1.5 block text-sm font-semibold">
            {t('form.service')} <span className="text-accent">*</span>
          </label>
          <select id="service" name="service" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              {t('form.chooseService')}
            </option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
            <option value="Other">{t('form.other')}</option>
          </select>
          {errors.service && <p className="text-accent mt-1 text-xs">{errors.service[0]}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">
          {t('form.message')} <span className="text-accent">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className={inputClass}
          placeholder={t('form.messagePlaceholder')}
        />
        {errors.message && <p className="text-accent mt-1 text-xs">{errors.message[0]}</p>}
      </div>

      {status === 'error' && (
        <div className="border-accent/40 bg-accent/5 rounded-xl border p-4 text-sm">
          <p>{serverError}</p>
          {waContinue && (
            <a
              href={waContinue}
              target="_blank"
              rel="noopener"
              className="text-whatsapp mt-2 inline-flex items-center gap-1.5 font-bold"
            >
              <WhatsAppIcon /> Send it on WhatsApp instead
            </a>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="bg-accent text-base shadow-glow min-h-12 w-full rounded-xl text-sm font-bold transition-all hover:brightness-110 disabled:opacity-60"
      >
        {status === 'submitting' ? t('form.sending') : t('form.submit')}
      </button>
    </form>
  )
}

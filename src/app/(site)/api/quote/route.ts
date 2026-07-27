import { NextResponse } from 'next/server'

import config from '@payload-config'
import { getPayload } from 'payload'

import { quoteSchema } from '@/lib/quote-schema'

const TO_EMAIL = 'info@zamantyre.com'
const FROM_EMAIL = 'Zaman Tyre Website <quotes@zamantyre.com>'

// Simple per-IP rate limit: 5 requests / 10 min. In-memory is fine at this
// traffic level; resets on redeploy.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

const rateLimited = (ip: string) => {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (rateLimited(ip)) {
    return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const parsed = quoteSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', issues: parsed.error.flatten().fieldErrors },
      { status: 400 },
    )
  }

  const { fullName, phone, email, service, message } = parsed.data

  // Save the lead first — email is best-effort, the inbox in /admin is the
  // source of truth.
  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'leads',
      data: { fullName, phone, email: email || undefined, service, message },
      overrideAccess: true,
    })
  } catch (err) {
    console.error('[quote] failed to save lead', err)
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    // Local dev / email not configured yet: succeed so the WhatsApp
    // continuation still works, and log the payload for visibility.
    console.log('[quote] RESEND_API_KEY not set — would send:', { fullName, phone, service })
    return NextResponse.json({ ok: true })
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      reply_to: email || undefined,
      subject: `Quote request: ${service} — ${fullName}`,
      text: [
        `Name: ${fullName}`,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : null,
        `Service: ${service}`,
        '',
        message,
      ]
        .filter(Boolean)
        .join('\n'),
    }),
  })

  if (!res.ok) {
    console.error('[quote] Resend error', res.status, await res.text())
    return NextResponse.json(
      { error: 'Could not send your request. Please use WhatsApp instead.' },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true })
}

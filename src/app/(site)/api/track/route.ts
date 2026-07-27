import { NextResponse } from 'next/server'

import config from '@payload-config'
import { getPayload } from 'payload'

// Records WhatsApp/call taps. Fire-and-forget from the client via
// sendBeacon; loose rate limit to keep bots from flooding the collection.
const WINDOW_MS = 60 * 1000
const MAX_PER_WINDOW = 20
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
  if (rateLimited(ip)) return NextResponse.json({ ok: true })

  let body: { type?: string; path?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: true })
  }

  if (body.type !== 'whatsapp' && body.type !== 'call') {
    return NextResponse.json({ ok: true })
  }

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'clicks',
      data: { type: body.type, path: (body.path ?? '').slice(0, 200) },
      overrideAccess: true,
    })
  } catch (err) {
    console.error('[track] failed', err)
  }

  return NextResponse.json({ ok: true })
}

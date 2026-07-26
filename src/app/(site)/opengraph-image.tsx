import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Zaman Tyre Trader — Tyre Shop in Wah Cantt & B-17 Islamabad'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 80,
          background: '#0E0E10',
          color: '#fff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#FFD200', letterSpacing: 6 }}>
          20+ YEARS · 90+ BRANDS · 2 BRANCHES
        </div>
        <div style={{ display: 'flex', fontSize: 84, fontWeight: 700, marginTop: 24 }}>
          ZAMAN <span style={{ color: '#FFD200', marginLeft: 20 }}>TYRE</span>
        </div>
        <div style={{ display: 'flex', fontSize: 40, marginTop: 16, color: '#d4d4d8' }}>
          Tyre Shop in Wah Cantt &amp; B-17 Islamabad
        </div>
        <div style={{ display: 'flex', fontSize: 28, marginTop: 40, color: '#25D366' }}>
          WhatsApp 0300 5888776 · Open Daily 9am–9pm
        </div>
      </div>
    ),
    size,
  )
}

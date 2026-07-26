import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service | Zaman Tyre Trader',
  description: 'Terms for using the Zaman Tyre Trader website and services.',
  robots: { index: false },
}

export default function TermsPage() {
  return (
    <main className="pt-24 pb-20 md:pt-32">
      <div className="text-muted mx-auto max-w-2xl space-y-5 px-4 text-sm leading-relaxed md:px-6">
        <h1 className="font-display text-3xl font-bold text-white uppercase">Terms of Service</h1>
        <h2 className="font-display text-lg font-bold text-white">Prices</h2>
        <p>
          Price ranges shown on this website are indicative and change with market rates and
          stock. The final price is the one we confirm to you on WhatsApp, by phone, or at the
          counter before work begins.
        </p>
        <h2 className="font-display text-lg font-bold text-white">Services & warranty</h2>
        <p>
          New tyres carry their manufacturer&apos;s warranty. Workmanship on fitting, balancing
          and alignment is guaranteed — if something we did isn&apos;t right, bring the vehicle
          back and we will correct it free of charge.
        </p>
        <h2 className="font-display text-lg font-bold text-white">Website content</h2>
        <p>
          We work to keep information on this site accurate, but stock and availability move
          daily. Always confirm on WhatsApp at 0300 5888776 before travelling for a specific
          tyre or rim.
        </p>
        <h2 className="font-display text-lg font-bold text-white">Contact</h2>
        <p>Zaman Tyre Trader · GT Road, Cantt, Wah · Block B1 Arcade, B-17 Multi Gardens, Islamabad.</p>
      </div>
    </main>
  )
}

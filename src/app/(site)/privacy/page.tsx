import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Zaman Tyre Trader',
  description: 'How Zaman Tyre Trader handles the information you share with us.',
  robots: { index: false },
}

export default function PrivacyPage() {
  return (
    <main className="pt-24 pb-20 md:pt-32">
      <div className="text-muted mx-auto max-w-2xl space-y-5 px-4 text-sm leading-relaxed md:px-6">
        <h1 className="font-display text-3xl font-bold text-white uppercase">Privacy Policy</h1>
        <p>
          Zaman Tyre Trader (&quot;we&quot;) operates zamantyre.com. This page explains what
          information we collect and how we use it.
        </p>
        <h2 className="font-display text-lg font-bold text-white">What we collect</h2>
        <p>
          When you send a quote request we collect your name, phone number, optional email
          address and your message. When you contact us on WhatsApp or by phone, we see the
          number you contact us from.
        </p>
        <h2 className="font-display text-lg font-bold text-white">How we use it</h2>
        <p>
          Only to respond to your enquiry, prepare your quote and provide the service you asked
          for. We do not sell, rent or share your information with third parties for marketing.
        </p>
        <h2 className="font-display text-lg font-bold text-white">Third-party services</h2>
        <p>
          Our website is hosted on Vercel, quote emails are delivered via Resend, and branch
          maps are embedded from Google Maps. Each processes only the data needed to provide
          that function.
        </p>
        <h2 className="font-display text-lg font-bold text-white">Contact</h2>
        <p>
          Questions about your data? Call 0300 5888776 or email info@zamantyre.com and we will
          help.
        </p>
      </div>
    </main>
  )
}

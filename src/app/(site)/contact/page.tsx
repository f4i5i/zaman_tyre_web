import type { Metadata } from 'next'

import { BranchCard } from '@/components/cards/BranchCard'
import { QuoteForm } from '@/components/forms/QuoteForm'
import { ClockIcon, PhoneIcon, WhatsAppIcon } from '@/components/icons'
import { SectionReveal } from '@/components/motion/SectionReveal'
import { ButtonLink } from '@/components/ui/Button'
import { getBranches, getServices, getSettings } from '@/lib/content'
import { waLink } from '@/lib/whatsapp'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Contact & Free Quote — Wah Cantt & B-17 Islamabad | Zaman Tyre Trader',
  description:
    'Get a free tyre quote from Zaman Tyre Trader. Call 0300 5888776, WhatsApp us, or visit our Wah Cantt (GT Road) or B-17 Islamabad (Multi Gardens) branch. Open daily 9am–9pm.',
}

export default async function ContactPage() {
  const [settings, branches, services] = await Promise.all([
    getSettings(),
    getBranches(),
    getServices(),
  ])
  const telHref = `tel:+${settings.whatsappNumber}`
  const waHref = waLink(settings.whatsappPrefill)

  return (
    <main className="pt-24 pb-20 md:pt-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionReveal>
          <h1 className="font-display max-w-2xl text-4xl font-bold uppercase md:text-5xl">
            Get in <span className="text-accent">Touch</span>
          </h1>
          <p className="text-muted mt-4 max-w-xl">
            Fastest answer: WhatsApp. Prefer a callback? Send the quote form and we&apos;ll ring
            you during opening hours.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <ButtonLink variant="whatsapp" href={waHref} target="_blank" rel="noopener">
              <WhatsAppIcon /> WhatsApp Us
            </ButtonLink>
            <ButtonLink variant="outline" href={telHref}>
              <PhoneIcon /> <span dir="ltr">{settings.phone}</span>
            </ButtonLink>
            <span className="text-muted flex items-center gap-2 text-sm">
              <ClockIcon className="text-accent size-4" /> {settings.hours}
            </span>
          </div>
        </SectionReveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <SectionReveal>
            <h2 className="font-display text-2xl font-bold uppercase">
              Request a <span className="text-accent">Free Quote</span>
            </h2>
            <p className="text-muted mt-2 mb-6 text-sm">
              We reply with a real price, not a &quot;starting from&quot;.
            </p>
            <QuoteForm services={services.map((s) => s.title)} />
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <h2 className="font-display text-2xl font-bold uppercase">
              Visit a <span className="text-accent">Branch</span>
            </h2>
            <div className="mt-6 space-y-6">
              {branches.map((branch) => (
                <BranchCard
                  key={branch.id}
                  branch={branch}
                  phone={settings.phone}
                  telHref={telHref}
                  hours={settings.hours}
                />
              ))}
            </div>
          </SectionReveal>
        </div>
      </div>
    </main>
  )
}

import Image from 'next/image'
import Link from 'next/link'

import { ClockIcon, MapPinIcon, PhoneIcon } from '@/components/icons'
import { getBranches, getServices, getSettings } from '@/lib/content'
import { T } from '@/lib/i18n'

export async function Footer() {
  const [settings, services, branches] = await Promise.all([
    getSettings(),
    getServices(),
    getBranches(),
  ])

  const socials = [
    { label: 'Facebook', href: settings.socials?.facebook },
    { label: 'Instagram', href: settings.socials?.instagram },
    { label: 'TikTok', href: settings.socials?.tiktok },
  ].filter((s) => s.href)

  return (
    <footer className="border-line bg-base-2 border-t">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/logo-96.png"
              alt="Zaman Tyre Traders logo"
              width={48}
              height={48}
              className="size-12 rounded-xl"
            />
            <p className="font-display text-lg font-bold uppercase">
              Zaman <span className="text-accent">Tyre</span> Trader
            </p>
          </div>
          <p className="text-muted mt-3 text-sm leading-relaxed">
            <T k="footer.blurb" />
          </p>
          {socials.length > 0 && (
            <div className="mt-4 flex gap-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href!}
                  target="_blank"
                  rel="noopener"
                  className="text-muted text-sm hover:text-accent"
                >
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="font-display text-sm font-bold tracking-wider uppercase"><T k="footer.services" /></p>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/services/${s.slug}`} className="text-muted text-sm hover:text-accent">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-bold tracking-wider uppercase"><T k="footer.branches" /></p>
          <ul className="mt-4 space-y-4">
            {branches.map((b) => (
              <li key={b.id} className="text-muted text-sm">
                <span className="flex items-start gap-2">
                  <MapPinIcon className="text-accent mt-0.5 size-4 shrink-0" />
                  <span>
                    <span className="font-semibold text-white">{b.name}</span>
                    <br />
                    {b.address}
                  </span>
                </span>
              </li>
            ))}
            <li className="text-muted flex items-center gap-2 text-sm">
              <ClockIcon className="text-accent size-4 shrink-0" /> {settings.hours}
            </li>
            <li className="text-muted flex items-center gap-2 text-sm">
              <PhoneIcon className="text-accent size-4 shrink-0" />
              <a href={`tel:+${settings.whatsappNumber}`} className="hover:text-accent">
                <span dir="ltr">{settings.phone}</span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-bold tracking-wider uppercase"><T k="footer.quickLinks" /></p>
          <ul className="mt-4 space-y-2">
            {[
              { href: '/products', label: 'Tyres & Rims' },
              { href: '/tyre-shop-wah-cantt', label: 'Tyre Shop Wah Cantt' },
              { href: '/tyre-shop-b-17-islamabad', label: 'Tyre Shop B-17 Islamabad' },
              { href: '/about', label: 'About Us' },
              { href: '/contact', label: 'Contact & Quote' },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted text-sm hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-line border-t">
        <div className="text-muted mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs sm:flex-row md:px-6">
          <p>© {new Date().getFullYear()} Zaman Tyre Trader. All rights reserved.</p>
          <p className="flex gap-4">
            <Link href="/privacy" className="hover:text-accent">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-accent">
              Terms
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}

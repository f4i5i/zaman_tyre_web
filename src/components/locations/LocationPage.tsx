import Image from 'next/image'
import { notFound } from 'next/navigation'

import { ReviewCard } from '@/components/cards/ReviewCard'
import { CTABand } from '@/components/home/CTABand'
import { ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from '@/components/icons'
import { SectionReveal } from '@/components/motion/SectionReveal'
import { RichText } from '@/components/RichText'
import { LocalBusinessJsonLd } from '@/components/seo/LocalBusinessJsonLd'
import { ButtonLink } from '@/components/ui/Button'
import { getBranch, getReviews, getServices, getSettings } from '@/lib/content'
import { waLink } from '@/lib/whatsapp'
import type { Media } from '@/payload-types'

// Shared template for the two local-SEO landing pages.
export async function LocationPage({ branchSlug }: { branchSlug: string }) {
  const [settings, branch, services, reviews] = await Promise.all([
    getSettings(),
    getBranch(branchSlug),
    getServices(),
    getReviews(branchSlug),
  ])
  if (!branch) notFound()

  const telHref = `tel:+${settings.whatsappNumber}`
  const waHref = waLink(settings.whatsappPrefill)
  const photos = (branch.photos ?? [])
    .map((p) => p.photo)
    .filter((p): p is Media => typeof p === 'object' && p !== null && !!p.url)

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

  return (
    <main className="pt-24 md:pt-32">
      <LocalBusinessJsonLd
        branch={branch}
        settings={settings}
        siteUrl={siteUrl}
        pageUrl={`${siteUrl}/tyre-shop-${branch.slug}`}
      />
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionReveal>
          <p className="text-accent text-sm font-bold tracking-[0.2em] uppercase">
            Zaman Tyre Trader
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-4xl font-bold uppercase md:text-5xl">
            Tyre Shop in <span className="text-accent">{branch.name}</span>
          </h1>

          <div className="text-muted mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <span className="flex items-center gap-2">
              <MapPinIcon className="text-accent size-4" /> {branch.address}
            </span>
            <span className="flex items-center gap-2">
              <ClockIcon className="text-accent size-4" /> {settings.hours}
            </span>
            <a href={telHref} className="hover:text-accent flex items-center gap-2">
              <PhoneIcon className="text-accent size-4" /> <span dir="ltr">{settings.phone}</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink variant="whatsapp" href={waHref} target="_blank" rel="noopener">
              <WhatsAppIcon /> WhatsApp This Branch
            </ButtonLink>
            {branch.directionsUrl && (
              <ButtonLink variant="accent" href={branch.directionsUrl} target="_blank" rel="noopener">
                <MapPinIcon /> Get Directions
              </ButtonLink>
            )}
          </div>
        </SectionReveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_24rem]">
          <SectionReveal>
            <RichText data={branch.localCopy} />

            <h2 className="font-display mt-10 text-2xl font-bold uppercase">
              Services at <span className="text-accent">{branch.name}</span>
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {services.map((s) => (
                <li
                  key={s.id}
                  className="border-line bg-base-2 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm"
                >
                  <span className="font-semibold">{s.title}</span>
                  <span className="text-accent text-xs font-semibold whitespace-nowrap">
                    {s.priceRange}
                  </span>
                </li>
              ))}
            </ul>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            {branch.mapEmbedUrl ? (
              <iframe
                src={branch.mapEmbedUrl}
                title={`Map — Zaman Tyre Trader ${branch.name}`}
                className="border-line h-80 w-full rounded-2xl border grayscale"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="tread-bg border-line bg-base-2 flex h-80 items-center justify-center rounded-2xl border">
                <div className="text-center">
                  <MapPinIcon className="text-accent mx-auto size-10" />
                  <p className="text-muted mt-3 px-6 text-sm">{branch.address}</p>
                </div>
              </div>
            )}

            {photos.length > 0 && (
              <div className="mt-5 grid grid-cols-2 gap-3">
                {photos.slice(0, 4).map((photo) => (
                  <Image
                    key={photo.id}
                    src={photo.url!}
                    alt={photo.alt}
                    width={photo.width ?? 400}
                    height={photo.height ?? 300}
                    className="border-line aspect-[4/3] w-full rounded-xl border object-cover"
                  />
                ))}
              </div>
            )}
          </SectionReveal>
        </div>

        {reviews.length > 0 && (
          <SectionReveal className="mt-16">
            <h2 className="font-display text-2xl font-bold uppercase">
              Reviews from <span className="text-accent">{branch.name}</span>
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {reviews.slice(0, 3).map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </SectionReveal>
        )}
      </div>

      <div className="mt-20">
        <CTABand
          phone={settings.phone}
          telHref={telHref}
          waHref={waHref}
          heading={`Coming to ${branch.name}?`}
          sub="Message your tyre size ahead — we'll confirm stock and have everything ready when you arrive."
        />
      </div>
    </main>
  )
}

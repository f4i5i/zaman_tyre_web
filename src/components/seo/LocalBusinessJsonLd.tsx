import type { Branch, Setting } from '@/payload-types'

type Props = {
  branch: Branch
  settings: Setting
  siteUrl: string
  pageUrl: string
}

// AutoRepair (subtype of LocalBusiness) schema for one branch.
// aggregateRating appears ONLY when a real Google rating exists in the CMS.
export function LocalBusinessJsonLd({ branch, settings, siteUrl, pageUrl }: Props) {
  const sameAs = [
    settings.socials?.facebook,
    settings.socials?.instagram,
    settings.socials?.tiktok,
  ].filter(Boolean)

  const data = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    '@id': `${siteUrl}/#branch-${branch.slug}`,
    name: `Zaman Tyre Trader — ${branch.name}`,
    url: pageUrl,
    telephone: `+${settings.whatsappNumber}`,
    email: settings.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: branch.address,
      addressLocality: 'Wah Cantt',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    ...(branch.geo?.lat && branch.geo?.lng
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: branch.geo.lat,
            longitude: branch.geo.lng,
          },
        }
      : {}),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '09:00',
      closes: '21:00',
    },
    priceRange: 'PKR 800 – 180,000',
    ...(sameAs.length > 0 ? { sameAs } : {}),
    // The Google rating belongs to the Shop 1 (GT Road) listing — never
    // claim it for other branches' schema.
    ...(settings.googleRating && branch.slug === 'wah-cantt'
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: settings.googleRating,
            bestRating: 5,
            ...(settings.googleReviewsUrl ? { url: settings.googleReviewsUrl } : {}),
          },
        }
      : {}),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

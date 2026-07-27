import { cache } from 'react'

import config from '@payload-config'
import { getPayload } from 'payload'

import type { Branch, Brand, Product, Review, Service, Setting, Vehicle } from '@/payload-types'

const db = () => getPayload({ config })

export const getSettings = cache(async (): Promise<Setting> => {
  const payload = await db()
  return payload.findGlobal({ slug: 'settings' })
})

export const getServices = cache(async (): Promise<Service[]> => {
  const payload = await db()
  const { docs } = await payload.find({
    collection: 'services',
    sort: 'order',
    limit: 20,
  })
  return docs
})

export const getService = cache(async (slug: string): Promise<Service | null> => {
  const payload = await db()
  const { docs } = await payload.find({
    collection: 'services',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  return docs[0] ?? null
})

export const getBranches = cache(async (): Promise<Branch[]> => {
  const payload = await db()
  const { docs } = await payload.find({ collection: 'branches', sort: 'createdAt', limit: 10 })
  return docs
})

export const getBranch = cache(async (slug: string): Promise<Branch | null> => {
  const payload = await db()
  const { docs } = await payload.find({
    collection: 'branches',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  return docs[0] ?? null
})

export const getBrands = cache(async (): Promise<Brand[]> => {
  const payload = await db()
  const { docs } = await payload.find({ collection: 'brands', sort: 'name', limit: 100 })
  return docs
})

export const getReviews = cache(async (branchSlug?: string): Promise<Review[]> => {
  const payload = await db()
  const { docs } = await payload.find({
    collection: 'reviews',
    where: branchSlug ? { 'branch.slug': { equals: branchSlug } } : {},
    limit: 12,
    depth: 1,
  })
  return docs
})

export type BilingualService = {
  id: number
  slug: string
  icon: string
  priceRange: string
  title: { en: string; ur: string }
  duration: { en: string; ur: string }
  bullets: { en: string[]; ur: string[] }
}

// Card-level service content in both locales, merged into one serializable
// shape so client components can switch language without refetching.
export const getServicesBilingual = cache(async (): Promise<BilingualService[]> => {
  const payload = await db()
  const query = { collection: 'services' as const, sort: 'order', limit: 20 }
  const [en, ur] = await Promise.all([
    payload.find({ ...query, locale: 'en' }),
    payload.find({ ...query, locale: 'ur', fallbackLocale: 'en' }),
  ])
  return en.docs.map((doc) => {
    const urDoc = ur.docs.find((d) => d.id === doc.id)
    return {
      id: doc.id,
      slug: doc.slug,
      icon: doc.icon,
      priceRange: doc.priceRange,
      title: { en: doc.title, ur: urDoc?.title ?? doc.title },
      duration: { en: doc.duration, ur: urDoc?.duration ?? doc.duration },
      bullets: {
        en: (doc.bullets ?? []).map((b) => b.text),
        ur: (urDoc?.bullets ?? doc.bullets ?? []).map((b) => b.text),
      },
    }
  })
})

export const getVehicles = cache(async (): Promise<Vehicle[]> => {
  const payload = await db()
  const { docs } = await payload.find({
    collection: 'vehicles',
    sort: 'make',
    limit: 200,
  })
  return docs
})

export const getProducts = cache(async (): Promise<Product[]> => {
  const payload = await db()
  const { docs } = await payload.find({
    collection: 'products',
    sort: '-featured',
    limit: 100,
    depth: 1,
  })
  return docs
})

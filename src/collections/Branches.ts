import type { CollectionConfig } from 'payload'

import { revalidateSite } from '../lib/revalidate'

export const Branches: CollectionConfig = {
  slug: 'branches',
  admin: { useAsTitle: 'name' },
  access: { read: () => true },
  hooks: {
    afterChange: [revalidateSite],
    afterDelete: [revalidateSite],
  },
  fields: [
    { name: 'name', type: 'text', required: true, admin: { description: 'e.g. Wah Cantt' } },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'address', type: 'text', required: true },
    {
      name: 'mapEmbedUrl',
      type: 'text',
      admin: { description: 'Google Maps embed URL (share → embed a map → copy the src)' },
    },
    {
      name: 'directionsUrl',
      type: 'text',
      admin: { description: 'Google Maps directions/place link' },
    },
    {
      name: 'geo',
      type: 'group',
      fields: [
        { name: 'lat', type: 'number' },
        { name: 'lng', type: 'number' },
      ],
    },
    {
      name: 'photos',
      type: 'array',
      fields: [{ name: 'photo', type: 'upload', relationTo: 'media', required: true }],
    },
    { name: 'localCopy', type: 'richText', admin: { description: 'Local SEO copy for this branch page (300+ words)' } },
  ],
}

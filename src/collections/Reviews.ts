import type { CollectionConfig } from 'payload'

import { revalidateSite } from '../lib/revalidate'

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  admin: { useAsTitle: 'author', defaultColumns: ['author', 'rating', 'branch'] },
  access: { read: () => true },
  hooks: {
    afterChange: [revalidateSite],
    afterDelete: [revalidateSite],
  },
  fields: [
    { name: 'author', type: 'text', required: true },
    { name: 'rating', type: 'number', required: true, min: 1, max: 5 },
    { name: 'quote', type: 'textarea', required: true },
    { name: 'branch', type: 'relationship', relationTo: 'branches' },
    { name: 'source', type: 'text', defaultValue: 'Google' },
  ],
}

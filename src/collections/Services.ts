import type { CollectionConfig } from 'payload'

import { revalidateSite } from '../lib/revalidate'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'priceRange', 'order'] },
  access: { read: () => true },
  hooks: {
    afterChange: [revalidateSite],
    afterDelete: [revalidateSite],
  },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    {
      name: 'icon',
      type: 'select',
      required: true,
      options: ['tyre', 'balance', 'alignment', 'nitrogen', 'oil', 'rim'],
    },
    { name: 'duration', type: 'text', required: true, localized: true, admin: { description: 'e.g. 30–60 min' } },
    { name: 'priceRange', type: 'text', required: true, admin: { description: 'e.g. PKR 2,000 – 109,000 each' } },
    {
      name: 'bullets',
      type: 'array',
      maxRows: 4,
      localized: true,
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    { name: 'description', type: 'richText' },
    {
      name: 'faq',
      type: 'array',
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}

import type { CollectionConfig } from 'payload'

import { revalidateSite } from '../lib/revalidate'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'category', 'featured'] },
  access: { read: () => true },
  hooks: {
    afterChange: [revalidateSite],
    afterDelete: [revalidateSite],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'brand', type: 'relationship', relationTo: 'brands' },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Passenger', value: 'passenger' },
        { label: 'SUV/4x4', value: 'suv' },
        { label: 'Performance', value: 'performance' },
        { label: 'Commercial', value: 'commercial' },
        { label: 'Rims', value: 'rims' },
      ],
    },
    {
      name: 'size',
      type: 'group',
      admin: { description: 'Tyre size, e.g. 195 / 65 / 15. Leave empty for rims.' },
      fields: [
        { name: 'width', type: 'number' },
        { name: 'profile', type: 'number' },
        { name: 'rim', type: 'number' },
      ],
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'featured', type: 'checkbox', defaultValue: false },
  ],
}

import type { CollectionConfig } from 'payload'

// One row per WhatsApp/Call tap on the site — the number the shop cares
// about. Created server-side by /api/track; not publicly readable.
export const Clicks: CollectionConfig = {
  slug: 'clicks',
  admin: {
    defaultColumns: ['type', 'path', 'createdAt'],
    description: 'WhatsApp and call button taps — the site’s conversion count',
  },
  access: {
    create: () => false, // API route uses overrideAccess
  },
  fields: [
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: 'WhatsApp', value: 'whatsapp' },
        { label: 'Call', value: 'call' },
      ],
    },
    { name: 'path', type: 'text', admin: { description: 'Page the tap happened on' } },
  ],
}

import type { GlobalConfig } from 'payload'

import { revalidateSite } from '../lib/revalidate'

export const Settings: GlobalConfig = {
  slug: 'settings',
  access: { read: () => true },
  hooks: {
    afterChange: [revalidateSite],
  },
  fields: [
    {
      name: 'promo',
      type: 'group',
      admin: { description: 'Announcement strip under the header. Leave disabled to hide.' },
      fields: [
        { name: 'enabled', type: 'checkbox', defaultValue: false },
        { name: 'textEn', type: 'text', admin: { description: 'English promo text' } },
        { name: 'textUr', type: 'text', admin: { description: 'Urdu promo text (اردو)' } },
      ],
    },
    {
      name: 'heroSlides',
      type: 'array',
      maxRows: 6,
      admin: {
        description:
          'Homepage carousel images (1920px wide works best). Replace the placeholders with real shop photos.',
      },
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
    },
    { name: 'phone', type: 'text', required: true, admin: { description: 'Display format, e.g. 0300 5888776' } },
    {
      name: 'whatsappNumber',
      type: 'text',
      required: true,
      admin: { description: 'International format without +, e.g. 923005888776' },
    },
    { name: 'whatsappPrefill', type: 'textarea', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'hours', type: 'text', required: true, admin: { description: 'e.g. Daily 9:00 AM – 9:00 PM' } },
    {
      name: 'socials',
      type: 'group',
      fields: [
        { name: 'facebook', type: 'text' },
        { name: 'instagram', type: 'text' },
        { name: 'tiktok', type: 'text' },
      ],
    },
    {
      name: 'stats',
      type: 'group',
      fields: [
        { name: 'brands', type: 'number', defaultValue: 90 },
        { name: 'years', type: 'number', defaultValue: 20 },
        { name: 'branches', type: 'number', defaultValue: 2 },
      ],
    },
    {
      name: 'googleRating',
      type: 'number',
      min: 1,
      max: 5,
      admin: { description: 'Leave empty until you have the real Google rating — hides rating site-wide' },
    },
    { name: 'googleReviewsUrl', type: 'text' },
  ],
}

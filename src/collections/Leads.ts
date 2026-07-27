import type { CollectionConfig } from 'payload'

// Quote-form submissions, saved as a lightweight CRM inside the admin.
// No public read access — created server-side by /api/quote only.
export const Leads: CollectionConfig = {
  slug: 'leads',
  admin: {
    useAsTitle: 'fullName',
    defaultColumns: ['fullName', 'phone', 'service', 'status', 'createdAt'],
    description: 'Quote requests from the website — update the status as you follow up',
  },
  access: {
    create: () => false, // API route uses overrideAccess
  },
  fields: [
    { name: 'fullName', type: 'text', required: true },
    { name: 'phone', type: 'text', required: true },
    { name: 'email', type: 'email' },
    { name: 'service', type: 'text', required: true },
    { name: 'message', type: 'textarea' },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Called back', value: 'called' },
        { label: 'Converted', value: 'converted' },
        { label: 'Closed (no sale)', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
  ],
}

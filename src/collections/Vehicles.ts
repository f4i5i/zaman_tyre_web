import type { CollectionConfig } from 'payload'

import { revalidateSite } from '../lib/revalidate'

export const Vehicles: CollectionConfig = {
  slug: 'vehicles',
  admin: {
    useAsTitle: 'model',
    defaultColumns: ['make', 'model', 'type'],
    description: 'Vehicle fitment guide — which tyres suit which car',
  },
  access: { read: () => true },
  hooks: {
    afterChange: [revalidateSite],
    afterDelete: [revalidateSite],
  },
  fields: [
    { name: 'make', type: 'text', required: true },
    { name: 'model', type: 'text', required: true },
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: 'Hatchback', value: 'hatchback' },
        { label: 'Sedan', value: 'sedan' },
        { label: 'Crossover', value: 'crossover' },
        { label: 'SUV / 4x4', value: 'suv' },
        { label: 'Pickup', value: 'pickup' },
        { label: 'Jeep / Off-road', value: 'jeep' },
        { label: 'Van', value: 'van' },
        { label: 'Mini Truck', value: 'minitruck' },
      ],
    },
    {
      name: 'sizes',
      type: 'array',
      required: true,
      minRows: 1,
      admin: { description: 'Factory tyre sizes, e.g. 195/65R15. First = most common.' },
      fields: [
        { name: 'size', type: 'text', required: true },
        { name: 'note', type: 'text', admin: { description: 'e.g. "Altis Grande" or "2019+ models"' } },
      ],
    },
    {
      name: 'tyreType',
      type: 'text',
      required: true,
      admin: { description: 'Recommended tyre category, e.g. "Eco / Touring" or "All-Terrain (A/T)"' },
    },
    {
      name: 'terrain',
      type: 'text',
      required: true,
      admin: { description: 'Where this setup works best, e.g. "City & motorway"' },
    },
    {
      name: 'brands',
      type: 'text',
      required: true,
      admin: { description: 'Recommended brands in stock, e.g. "Yokohama, Dunlop, General"' },
    },
    { name: 'note', type: 'textarea' },
  ],
}

import type { Metadata } from 'next'

import { LocationPage } from '@/components/locations/LocationPage'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Zaman Tyre Trader Shop 2 — Wah Cantt | 90+ Tyre Brands',
  description:
    'Our second full-service branch in Wah Cantt. 90+ tyre brands, fitting, 3D alignment, balancing & rims while you wait. Open daily 9am–9pm. Call 0300 5888776.',
}

export default function Shop2Page() {
  return <LocationPage branchSlug="wah-cantt-shop-2" />
}

import type { Metadata } from 'next'

import { LocationPage } from '@/components/locations/LocationPage'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Tyre Shop in Wah Cantt — GT Road | Zaman Tyre Trader',
  description:
    'Trusted tyre shop on GT Road, Wah Cantt for 20+ years. 90+ brands, fitting, 3D alignment, balancing & rims while you wait. Open daily 9am–9pm. Call 0300 5888776.',
}

export default function WahCanttPage() {
  return <LocationPage branchSlug="wah-cantt" />
}

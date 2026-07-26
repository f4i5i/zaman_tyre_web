import type { Metadata } from 'next'

import { LocationPage } from '@/components/locations/LocationPage'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Tyre Shop in B-17 Islamabad — Multi Gardens | Zaman Tyre Trader',
  description:
    'Full-service tyre shop in Block B1 Arcade, B-17 Multi Gardens, Islamabad. 90+ brands, fitting, 3D alignment & balancing while you wait. Open daily 9am–9pm. Call 0300 5888776.',
}

export default function B17IslamabadPage() {
  return <LocationPage branchSlug="b-17-islamabad" />
}

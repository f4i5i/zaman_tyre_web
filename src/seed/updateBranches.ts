import config from '@payload-config'
import { getPayload } from 'payload'

import { richText } from './richText'

// One-off migration: B-17 Islamabad branch closed; both shops are now in
// Wah Cantt with exact Google Maps links provided by the owner.

const SHOP1 = {
  name: 'Wah Cantt',
  slug: 'wah-cantt',
  address: 'GT Road, Cantt, Wah',
  directionsUrl: 'https://maps.app.goo.gl/FkNJZHnmmJqNjLox8',
  mapEmbedUrl: 'https://maps.google.com/maps?q=33.7552998,72.7475405&z=16&output=embed',
  geo: { lat: 33.7552998, lng: 72.7475405 },
}

const SHOP2 = {
  name: 'Wah Cantt — Shop 2',
  slug: 'wah-cantt-shop-2',
  address: 'Wah Cantt', // TODO owner: exact street address via /admin
  directionsUrl: 'https://maps.app.goo.gl/JGgs5btk7Yddho956',
  mapEmbedUrl: 'https://maps.google.com/maps?q=33.788202,72.720064&z=16&output=embed',
  geo: { lat: 33.788202, lng: 72.720064 },
  localCopy: richText([
    'Our second branch brings the same twenty-plus years of tyre expertise that made the GT Road shop a household name to the other side of Wah Cantt. Same owners, same standards, same honest pricing — now closer to home for thousands of families in the northern sectors of Wah.',
    'Like our flagship branch, Shop 2 keeps serious stock: 90+ tyre brands covering every popular size for hatchbacks, sedans, SUVs, 4x4s and commercial vehicles. Premium names like Michelin, Yokohama and Dunlop sit alongside quality imported and Chinese brands, so you can choose by budget without compromising on safety.',
    'The branch is equipped with computerized wheel balancing and 3D alignment machines, nitrogen air filling and a quick-lube oil change bay. Buying rims? Browse our alloy wheel range and drive out with them fitted and balanced the same day. Most services are completed in under an hour while you wait.',
    'Tap "Get Directions" for the exact pin — we are open every day, 9am to 9pm. Message us your tyre size or car model on WhatsApp and we will have your tyres ready when you arrive.',
  ]),
}

const run = async () => {
  const payload = await getPayload({ config })

  const { docs } = await payload.find({ collection: 'branches', limit: 10 })

  const shop1Doc = docs.find((d) => d.slug === 'wah-cantt')
  if (shop1Doc) {
    await payload.update({ collection: 'branches', id: shop1Doc.id, data: SHOP1 })
    payload.logger.info('Shop 1 updated (GT Road, Wah Cantt)')
  }

  const oldB17 = docs.find((d) => d.slug === 'b-17-islamabad')
  const shop2Doc = docs.find((d) => d.slug === 'wah-cantt-shop-2')
  if (oldB17) {
    await payload.update({ collection: 'branches', id: oldB17.id, data: SHOP2 })
    payload.logger.info('B-17 branch converted to Wah Cantt Shop 2')
  } else if (!shop2Doc) {
    await payload.create({ collection: 'branches', data: SHOP2 })
    payload.logger.info('Shop 2 created')
  }

  payload.logger.info('Branch update complete')
}

await run()
process.exit(0)

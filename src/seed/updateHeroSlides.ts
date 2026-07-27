import path from 'path'

import config from '@payload-config'
import { getPayload } from 'payload'

// One-off: replace the engine-bay hero slide (off-topic for a tyre shop)
// with a 5-image, all-tyre-relevant set.

const desired = [
  { file: 'hero-shop-stack.jpg', alt: 'Wall of new branded tyres with size labels inside the tyre shop' },
  { file: 'hero-tyres.jpg', alt: 'Stacks of new tyres with fresh tread at the tyre shop' },
  { file: 'hero-warehouse.jpg', alt: 'Warehouse stacks of new tyres showing different tread patterns' },
  { file: 'hero-amg.jpg', alt: 'Red performance car on black alloy wheels parked by a forest road' },
  { file: 'hero-suv.jpg', alt: 'White SUV with prominent black wheels on a gravel road' },
]

const run = async () => {
  const payload = await getPayload({ config })
  const dir = path.resolve(process.cwd(), 'seed-assets')

  const slides: { image: number }[] = []
  for (const img of desired) {
    const { docs } = await payload.find({
      collection: 'media',
      where: { filename: { equals: img.file } },
      limit: 1,
    })
    let media = docs[0]
    if (!media) {
      media = await payload.create({
        collection: 'media',
        data: { alt: img.alt },
        filePath: path.join(dir, img.file),
      })
      payload.logger.info(`Uploaded ${img.file}`)
    }
    slides.push({ image: media.id })
  }

  await payload.updateGlobal({ slug: 'settings', data: { heroSlides: slides } })
  payload.logger.info(`Hero slides set: ${slides.length}`)

  // Drop media no longer in the slide set
  for (const oldFile of ['hero-engine.jpg', 'hero-car.jpg', 'hero-bmw.jpg']) {
    const { docs } = await payload.find({
      collection: 'media',
      where: { filename: { equals: oldFile } },
      limit: 1,
    })
    if (docs[0]) {
      await payload.delete({ collection: 'media', id: docs[0].id })
      payload.logger.info(`Removed ${oldFile}`)
    }
  }
}

await run()
process.exit(0)

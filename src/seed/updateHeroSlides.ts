import path from 'path'

import config from '@payload-config'
import { getPayload } from 'payload'

// One-off: replace the engine-bay hero slide (off-topic for a tyre shop)
// with a 5-image, all-tyre-relevant set.

const desired = [
  { file: 'hero-tyres.jpg', alt: 'Stacks of new tyres with fresh tread at the tyre shop' },
  { file: 'hero-amg.jpg', alt: 'Red performance car on black alloy wheels parked by a forest road' },
  { file: 'hero-car.jpg', alt: 'Black performance car driving on the highway at dusk' },
  { file: 'hero-suv.jpg', alt: 'White SUV with prominent black wheels on a gravel road' },
  { file: 'hero-bmw.jpg', alt: 'Grey coupe with dark alloy wheels at sunset' },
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

  // Drop the now-unused engine image
  const { docs: engine } = await payload.find({
    collection: 'media',
    where: { filename: { equals: 'hero-engine.jpg' } },
    limit: 1,
  })
  if (engine[0]) {
    await payload.delete({ collection: 'media', id: engine[0].id })
    payload.logger.info('Removed engine-bay image')
  }
}

await run()
process.exit(0)

import config from '@payload-config'
import { getPayload } from 'payload'

import { GOOGLE_RATING, googleReviews } from './reviews'
import { richText } from './richText'
import { vehicles } from './vehicles'

const services = [
  {
    title: 'Tyre Change',
    slug: 'tyre-change',
    icon: 'tyre' as const,
    duration: '30–60 min',
    priceRange: 'PKR 2,000 – 109,000 each',
    bullets: [
      { text: 'New & quality used tyres' },
      { text: 'Expert installation while you wait' },
      { text: 'Brand warranty on new tyres' },
    ],
    description: richText([
      'From daily-driver hatchbacks to 4x4s and commercial vehicles, we stock 90+ tyre brands including Yokohama, Dunlop, Michelin and a full range of imported and Chinese options. Our fitters remove your old tyres, mount and seat the new ones, and torque every wheel to spec — all while you wait.',
      'Not sure which tyre suits your car and budget? Tell us your size or your car model on WhatsApp and we will send you real options with prices in minutes.',
    ]),
    faq: [
      {
        question: 'How do I know my tyre size?',
        answer: 'It is printed on your current tyre sidewall, e.g. 195/65R15. Send us a photo on WhatsApp and we will read it for you.',
      },
      {
        question: 'Do you buy old tyres?',
        answer: 'Yes, we adjust the value of your usable old tyres against your new purchase.',
      },
      {
        question: 'Is fitting included in the tyre price?',
        answer: 'Yes — fitting and nitrogen air are free with every tyre purchase.',
      },
    ],
    order: 1,
  },
  {
    title: 'Wheel Balancing',
    slug: 'wheel-balancing',
    icon: 'balance' as const,
    duration: '20–30 min',
    priceRange: 'PKR 1,500 – 3,000',
    bullets: [
      { text: 'Computerized static + dynamic balancing' },
      { text: 'Removes steering vibration' },
      { text: 'Extends tyre life' },
    ],
    description: richText([
      'Vibration in the steering wheel at speed usually means your wheels are out of balance. Our computerized balancer measures static and dynamic imbalance and corrects it with precision weights, giving you a smooth, quiet ride and even tyre wear.',
    ]),
    faq: [
      {
        question: 'When should I balance my wheels?',
        answer: 'With every new tyre fitting, after a puncture repair, or whenever you feel vibration above 80 km/h.',
      },
    ],
    order: 2,
  },
  {
    title: '3D Wheel Alignment',
    slug: '3d-wheel-alignment',
    icon: 'alignment' as const,
    duration: '45–75 min',
    priceRange: 'PKR 1,000 – 3,000',
    bullets: [
      { text: '3D / laser alignment technology' },
      { text: 'All vehicle types' },
      { text: 'Service warranty' },
    ],
    description: richText([
      'If your car pulls to one side or your tyres wear unevenly, your alignment is out. Our 3D alignment system measures camber, caster and toe with laser accuracy and sets them back to manufacturer spec for any vehicle — sedan, SUV or commercial.',
    ]),
    faq: [
      {
        question: 'How often should I get alignment?',
        answer: 'Every 10,000 km, after hitting a deep pothole, or with every new set of tyres.',
      },
    ],
    order: 3,
  },
  {
    title: 'Nitrogen Air',
    slug: 'nitrogen-air',
    icon: 'nitrogen' as const,
    duration: '15–25 min',
    priceRange: 'Free with tyre purchase',
    bullets: [
      { text: 'More stable tyre pressure' },
      { text: 'Better fuel mileage' },
      { text: 'Longer tyre life' },
    ],
    description: richText([
      'Nitrogen holds pressure longer than regular air and is less affected by temperature, which means better fuel economy, more even wear and longer tyre life. Free with every tyre purchase at both branches.',
    ]),
    faq: [
      {
        question: 'Can I top up nitrogen with normal air?',
        answer: 'Yes, it is completely safe — just come back and we will restore the nitrogen fill.',
      },
    ],
    order: 4,
  },
  {
    title: 'Oil Change',
    slug: 'oil-change',
    icon: 'oil' as const,
    duration: '30–45 min',
    priceRange: 'PKR 800 – 1,800 / ltr',
    bullets: [
      { text: 'Quality engine oils' },
      { text: 'Filter replacement' },
      { text: 'Free engine inspection' },
    ],
    description: richText([
      'Quick lube service with quality mineral, semi-synthetic and fully synthetic oils. Every oil change includes a filter replacement option and a free visual engine inspection so small problems are caught before they become expensive ones.',
    ]),
    faq: [
      {
        question: 'Which oil is right for my car?',
        answer: 'Tell us your car model and mileage on WhatsApp and we will recommend the right grade and brand for your budget.',
      },
    ],
    order: 5,
  },
  {
    title: 'Rims & Wheels',
    slug: 'rims-wheels',
    icon: 'rim' as const,
    duration: '60–120 min',
    priceRange: 'PKR 12,000 – 180,000',
    bullets: [
      { text: 'Premium alloy & steel rims' },
      { text: 'Wide selection of styles' },
      { text: 'Installation + balancing included' },
    ],
    description: richText([
      'Upgrade the look of your car with our range of alloy and steel rims — from clean OEM-style wheels to aggressive aftermarket designs, in sizes 12" to 22". Every rim purchase includes professional installation and computerized balancing.',
    ]),
    faq: [
      {
        question: 'Will bigger rims affect my ride?',
        answer: 'Larger rims with lower-profile tyres feel sportier but firmer. We will advise the best size combination for your car before you buy.',
      },
    ],
    order: 6,
  },
]

const branches = [
  {
    name: 'Wah Cantt',
    slug: 'wah-cantt',
    address: 'GT Road, Cantt, Wah',
    directionsUrl: 'https://maps.app.goo.gl/FkNJZHnmmJqNjLox8',
    mapEmbedUrl: 'https://maps.google.com/maps?q=33.7552998,72.7475405&z=16&output=embed',
    geo: { lat: 33.7552998, lng: 72.7475405 },
    localCopy: richText([
      'Zaman Tyre Trader started right here on GT Road, Wah Cantt, more than twenty years ago — a single shop built on one simple idea: sell the right tyre at an honest price and fit it properly. Today it is one of the most trusted names for tyres in Wah Cantt, Taxila and the surrounding areas, and the GT Road branch remains our flagship.',
      'Drivers come to us from Wah Cantt, Taxila, Hassan Abdal, Kamra and Islamabad because we keep real stock: over 90 brands, from premium Yokohama, Dunlop and Michelin to dependable imported and Chinese options that suit every budget. Whether you drive a Mehran, a Corolla, a Civic or a Land Cruiser, the size you need is usually on the shelf — and if it is not, we can arrange it fast.',
      'The Wah Cantt branch offers complete wheel care under one roof: new and used tyre fitting, computerized wheel balancing, 3D laser alignment, nitrogen air, oil changes and a wide range of alloy rims. Most jobs are done while you wait — a tyre change takes under an hour, and you can watch our fitters work.',
      'We are on GT Road in Wah Cantt, easy to reach from the main road with space to park. Open every day from 9am to 9pm, including Sundays. Send us your tyre size on WhatsApp before you leave home and we will confirm stock and price so your visit takes minutes, not hours.',
    ]),
  },
  {
    name: 'Wah Cantt — Shop 2',
    slug: 'wah-cantt-shop-2',
    address: 'Wah Cantt',
    directionsUrl: 'https://maps.app.goo.gl/JGgs5btk7Yddho956',
    mapEmbedUrl: 'https://maps.google.com/maps?q=33.788202,72.720064&z=16&output=embed',
    geo: { lat: 33.788202, lng: 72.720064 },
    localCopy: richText([
      'Our second branch brings the same twenty-plus years of tyre expertise that made the GT Road shop a household name to the other side of Wah Cantt. Same owners, same standards, same honest pricing — now closer to home for thousands of families in the northern sectors of Wah.',
      'Like our flagship branch, Shop 2 keeps serious stock: 90+ tyre brands covering every popular size for hatchbacks, sedans, SUVs, 4x4s and commercial vehicles. Premium names like Michelin, Yokohama and Dunlop sit alongside quality imported and Chinese brands, so you can choose by budget without compromising on safety.',
      'The branch is equipped with computerized wheel balancing and 3D alignment machines, nitrogen air filling and a quick-lube oil change bay. Buying rims? Browse our alloy wheel range and drive out with them fitted and balanced the same day. Most services are completed in under an hour while you wait.',
      'Tap "Get Directions" for the exact pin — we are open every day, 9am to 9pm. Message us your tyre size or car model on WhatsApp and we will have your tyres ready when you arrive.',
    ]),
  },
]

const brands = [
  { name: 'Yokohama', featured: true },
  { name: 'Dunlop', featured: true },
  { name: 'Michelin', featured: true },
  { name: 'Bridgestone', featured: false },
  { name: 'Hankook', featured: false },
  { name: 'Kumho', featured: false },
  { name: 'General', featured: false },
  { name: 'Triangle', featured: false },
]

// Common sizes drivers in Pakistan actually search for; prices stay "ask on
// WhatsApp" by design. Brand is linked by name after brands are seeded.
const products = [
  { name: 'BluEarth ES32', brandName: 'Yokohama', category: 'passenger' as const, size: { width: 195, profile: 65, rim: 15 }, featured: true },
  { name: 'SP Touring R1', brandName: 'Dunlop', category: 'passenger' as const, size: { width: 185, profile: 70, rim: 14 }, featured: true },
  { name: 'Energy XM2+', brandName: 'Michelin', category: 'passenger' as const, size: { width: 175, profile: 65, rim: 14 }, featured: true },
  { name: 'Turanza T005A', brandName: 'Bridgestone', category: 'passenger' as const, size: { width: 205, profile: 55, rim: 16 }, featured: false },
  { name: 'Dynapro HT', brandName: 'Hankook', category: 'suv' as const, size: { width: 265, profile: 65, rim: 17 }, featured: true },
  { name: 'Grandtrek AT25', brandName: 'Dunlop', category: 'suv' as const, size: { width: 265, profile: 60, rim: 18 }, featured: false },
  { name: 'Ventus Prime 4', brandName: 'Hankook', category: 'performance' as const, size: { width: 225, profile: 45, rim: 17 }, featured: false },
  { name: 'Crugen HP71', brandName: 'Kumho', category: 'suv' as const, size: { width: 235, profile: 60, rim: 18 }, featured: false },
  { name: 'TR259 Light Truck', brandName: 'Triangle', category: 'commercial' as const, size: { width: 195, profile: 75, rim: 16 }, featured: false },
  { name: 'Alloy Rim 5-Spoke 17"', brandName: null, category: 'rims' as const, size: { rim: 17 }, featured: true },
]

const seedProducts = async (payload: Awaited<ReturnType<typeof getPayload>>) => {
  const existing = await payload.count({ collection: 'products' })
  if (existing.totalDocs > 0) {
    payload.logger.info('Products seed skipped — already exist')
    return
  }
  payload.logger.info('Seeding products…')
  const { docs: brandDocs } = await payload.find({ collection: 'brands', limit: 100 })
  const brandId = (name: string | null) => brandDocs.find((b) => b.name === name)?.id ?? null
  for (const { brandName, ...product } of products) {
    await payload.create({
      collection: 'products',
      data: { ...product, brand: brandId(brandName) },
    })
  }
}

// Placeholder hero images (Unsplash, free license) — the shop admin replaces
// these with real branch photos via Settings → Hero Slides.
const heroImages = [
  { file: 'hero-shop-stack.jpg', alt: 'Wall of new branded tyres with size labels inside the tyre shop' },
  { file: 'hero-tyres.jpg', alt: 'Stacks of new tyres with fresh tread at the tyre shop' },
  { file: 'hero-warehouse.jpg', alt: 'Warehouse stacks of new tyres showing different tread patterns' },
  { file: 'hero-amg.jpg', alt: 'Red performance car on black alloy wheels parked by a forest road' },
  { file: 'hero-suv.jpg', alt: 'White SUV with prominent black wheels on a gravel road' },
]

// Urdu translations for the card-level service fields. Written every run
// (idempotent) so enabling localization never leaves either locale empty.
const serviceUrdu: Record<string, { title: string; duration: string; bullets: string[] }> = {
  'tyre-change': {
    title: 'ٹائر تبدیلی',
    duration: '30–60 منٹ',
    bullets: ['نئے اور معیاری استعمال شدہ ٹائر', 'آپ کے انتظار میں ماہرانہ فٹنگ', 'نئے ٹائروں پر برانڈ وارنٹی'],
  },
  'wheel-balancing': {
    title: 'وہیل بیلنسنگ',
    duration: '20–30 منٹ',
    bullets: ['کمپیوٹرائزڈ اسٹیٹک + ڈائنامک بیلنسنگ', 'اسٹیئرنگ کی تھرتھراہٹ ختم', 'ٹائر کی عمر میں اضافہ'],
  },
  '3d-wheel-alignment': {
    title: '3D وہیل الائنمنٹ',
    duration: '45–75 منٹ',
    bullets: ['3D / لیزر الائنمنٹ ٹیکنالوجی', 'ہر قسم کی گاڑیاں', 'سروس وارنٹی'],
  },
  'nitrogen-air': {
    title: 'نائٹروجن ہوا',
    duration: '15–25 منٹ',
    bullets: ['زیادہ مستحکم ٹائر پریشر', 'بہتر فیول ایوریج', 'ٹائر کی لمبی عمر'],
  },
  'oil-change': {
    title: 'آئل تبدیلی',
    duration: '30–45 منٹ',
    bullets: ['معیاری انجن آئل', 'فلٹر کی تبدیلی', 'مفت انجن معائنہ'],
  },
  'rims-wheels': {
    title: 'رمز اور وہیلز',
    duration: '60–120 منٹ',
    bullets: ['پریمیم الائے اور اسٹیل رمز', 'ڈیزائنز کا وسیع انتخاب', 'فٹنگ + بیلنسنگ شامل'],
  },
}

const seedReviews = async (payload: Awaited<ReturnType<typeof getPayload>>) => {
  const existing = await payload.count({ collection: 'reviews' })
  if (existing.totalDocs > 0) {
    payload.logger.info('Reviews seed skipped — already exist')
    return
  }
  payload.logger.info('Seeding Google reviews…')
  const { docs } = await payload.find({
    collection: 'branches',
    where: { slug: { equals: 'wah-cantt' } },
    limit: 1,
  })
  const branchId = docs[0]?.id ?? null
  for (const review of googleReviews) {
    await payload.create({
      collection: 'reviews',
      data: { ...review, branch: branchId, source: 'Google' },
    })
  }
  await payload.updateGlobal({ slug: 'settings', data: { googleRating: GOOGLE_RATING } })
  payload.logger.info(`Seeded ${googleReviews.length} reviews, rating ${GOOGLE_RATING}`)
}

const seedPromo = async (payload: Awaited<ReturnType<typeof getPayload>>) => {
  const settings = await payload.findGlobal({ slug: 'settings' })
  if (settings.promo?.textEn) return
  payload.logger.info('Seeding sample promo…')
  await payload.updateGlobal({
    slug: 'settings',
    data: {
      promo: {
        enabled: true,
        textEn: 'This week: free nitrogen air with every tyre purchase 🎉',
        textUr: 'اس ہفتے: ہر ٹائر کی خریداری پر نائٹروجن ہوا مفت 🎉',
      },
    },
  })
}

const seedServiceTranslations = async (payload: Awaited<ReturnType<typeof getPayload>>) => {
  payload.logger.info('Upserting service locales…')
  const { docs } = await payload.find({ collection: 'services', limit: 20, locale: 'en' })
  for (const doc of docs) {
    const en = services.find((s) => s.slug === doc.slug)
    const ur = serviceUrdu[doc.slug]
    if (en) {
      await payload.update({
        collection: 'services',
        id: doc.id,
        locale: 'en',
        data: { title: en.title, duration: en.duration, bullets: en.bullets },
      })
    }
    if (ur) {
      await payload.update({
        collection: 'services',
        id: doc.id,
        locale: 'ur',
        data: {
          title: ur.title,
          duration: ur.duration,
          bullets: ur.bullets.map((text) => ({ text })),
        },
      })
    }
  }
}

const seedVehicles = async (payload: Awaited<ReturnType<typeof getPayload>>) => {
  const existing = await payload.count({ collection: 'vehicles' })
  if (existing.totalDocs > 0) {
    payload.logger.info('Vehicles seed skipped — already exist')
    return
  }
  payload.logger.info('Seeding vehicles…')
  for (const vehicle of vehicles) {
    await payload.create({ collection: 'vehicles', data: vehicle })
  }
}

const seedHeroSlides = async (payload: Awaited<ReturnType<typeof getPayload>>) => {
  const settings = await payload.findGlobal({ slug: 'settings' })
  if (settings.heroSlides && settings.heroSlides.length > 0) {
    payload.logger.info('Hero slides seed skipped — already exist')
    return
  }
  const { existsSync } = await import('fs')
  const path = await import('path')
  const dir = path.resolve(process.cwd(), 'seed-assets')
  const slides: { image: number }[] = []
  for (const img of heroImages) {
    const filePath = path.join(dir, img.file)
    if (!existsSync(filePath)) {
      payload.logger.warn(`Hero seed: missing ${filePath}, skipping`)
      continue
    }
    const media = await payload.create({
      collection: 'media',
      data: { alt: img.alt },
      filePath,
    })
    slides.push({ image: media.id })
  }
  if (slides.length > 0) {
    await payload.updateGlobal({ slug: 'settings', data: { heroSlides: slides } })
    payload.logger.info(`Seeded ${slides.length} hero slides`)
  }
}

export const seed = async () => {
  const payload = await getPayload({ config })

  const existing = await payload.count({ collection: 'services' })
  if (existing.totalDocs > 0) {
    payload.logger.info('Core seed skipped — services already exist')
    await seedProducts(payload)
    await seedHeroSlides(payload)
    await seedVehicles(payload)
    await seedServiceTranslations(payload)
    await seedPromo(payload)
    await seedReviews(payload)
    return
  }

  payload.logger.info('Seeding settings…')
  await payload.updateGlobal({
    slug: 'settings',
    data: {
      phone: '0300 5888776',
      whatsappNumber: '923005888776',
      whatsappPrefill:
        'Hi Zaman Tyre Trader, I need tyres for my ___ (car/size). Which branch has them in stock?',
      email: 'info@zamantyre.com',
      hours: 'Daily 9:00 AM – 9:00 PM',
      socials: { facebook: '', instagram: '', tiktok: '' },
      stats: { brands: 90, years: 20, branches: 2 },
      googleRating: null,
      googleReviewsUrl: '',
    },
  })

  payload.logger.info('Seeding services…')
  for (const service of services) {
    await payload.create({ collection: 'services', data: service })
  }

  payload.logger.info('Seeding branches…')
  for (const branch of branches) {
    await payload.create({ collection: 'branches', data: branch })
  }

  payload.logger.info('Seeding brands…')
  for (const brand of brands) {
    await payload.create({ collection: 'brands', data: brand })
  }

  await seedProducts(payload)
  await seedHeroSlides(payload)
  await seedVehicles(payload)
  await seedServiceTranslations(payload)

  payload.logger.info('Seed complete')
}

await seed()
process.exit(0)

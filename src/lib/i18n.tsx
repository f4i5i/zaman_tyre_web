'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from 'react'

export type Lang = 'en' | 'ur'

// UI-string dictionary. Technical terms (tyre sizes, brand names) deliberately
// stay in English — standard practice in Pakistani automotive content.
const dict = {
  en: {
    // Nav
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.products': 'Products',
    'nav.branches': 'Branches',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    // Common CTAs
    'cta.whatsapp': 'WhatsApp',
    'cta.whatsappUs': 'WhatsApp Us',
    'cta.call': 'Call',
    'cta.callNow': 'Call Now',
    'cta.directions': 'Get Directions',
    'cta.whatsappSize': 'WhatsApp Your Tyre Size',
    // Hero
    'hero.eyebrow': '20+ Years of Trust on the Road',
    'hero.h1pre': 'Tyre Shop in Wah Cantt & ',
    'hero.h1highlight': 'B-17 Islamabad',
    'hero.h1post': '',
    'hero.sub': '90+ brands in stock. Fitting, 3D alignment & balancing while you wait. Open daily 9am–9pm.',
    'hero.chipYears': '20+ years experience',
    'hero.chipBranches': '2 branches',
    'hero.chipBrands': '90+ tyre brands',
    // Section headings
    'sec.findSizePre': 'Find Your ',
    'sec.findSizeHl': 'Tyre Size',
    'sec.servicesPre': 'Complete ',
    'sec.servicesHl': 'Wheel Care',
    'sec.servicesSub': 'Six services, two branches, one standard: done properly while you wait.',
    'sec.vehiclePre': 'Tyres for ',
    'sec.vehicleHl': 'Your Vehicle',
    'sec.vehicleSub': 'From Mehran to Land Cruiser — search your car and see the factory size, the right tyre type for your roads, and the brands we recommend.',
    'sec.anatomyPre': 'Read Your Tyre ',
    'sec.anatomyHl': 'Like a Pro',
    'sec.anatomySub': 'Every marking on your tyre’s sidewall means something — size, speed, load, even the week it was made. Tap each one to decode it.',
    'sec.branchesPre': 'Two Branches, ',
    'sec.branchesHl': 'Same Standard',
    'sec.reviewsPre': 'What Drivers ',
    'sec.reviewsHl': 'Say',
    // CTA band
    'band.heading': 'Need tyres today?',
    'band.sub': "We're open till 9pm — message us your size and drive in.",
    // Footer
    'footer.services': 'Services',
    'footer.branches': 'Branches',
    'footer.quickLinks': 'Quick Links',
    'footer.blurb': '90+ tyre brands, fitting, balancing and 3D alignment — serving Wah Cantt and Islamabad for over 20 years.',
    // Quote form
    'form.fullName': 'Full Name',
    'form.phone': 'Phone',
    'form.email': 'Email',
    'form.optional': '(optional)',
    'form.service': 'Service Needed',
    'form.chooseService': 'Choose a service',
    'form.other': 'Other / not sure',
    'form.message': 'Message',
    'form.messagePlaceholder': 'Car model, tyre size if you know it, and what you need…',
    'form.submit': 'Get My Quote',
    'form.sending': 'Sending…',
    'form.successTitle': 'Request sent ✓',
    'form.successSub': "We'll call you back during opening hours. Want a faster answer?",
    'form.continueWa': 'Continue on WhatsApp',
    // Vehicle finder
    'vf.searchPlaceholder': 'Search your car — e.g. Corolla, Alto, Hilux…',
    'vf.all': 'All Vehicles',
    'vf.hatchback': 'Hatchback',
    'vf.sedan': 'Sedan',
    'vf.crossover': 'Crossover',
    'vf.suv': 'SUV / 4x4',
    'vf.pickup': 'Pickup',
    'vf.jeep': 'Jeep / Off-road',
    'vf.van': 'Van',
    'vf.minitruck': 'Mini Truck',
    'vf.tyreType': 'Tyre type:',
    'vf.bestFor': 'Best for:',
    'vf.recommend': 'We recommend:',
    'vf.getPrices': 'Get Prices',
    'vf.emptyTitle': "We know your car — it's just not listed yet.",
    'vf.emptySub': "Message us the make and model (or a photo of the tyre sidewall) and we'll tell you the right size, options and prices.",
    'vf.askWa': 'Ask About My Car',
    'vf.keepTyping': 'Keep typing to narrow the list down…',
    'vf.disclaimer': "Factory sizes shown — always confirm against the sticker inside your driver's door or your current tyre's sidewall. Unsure? WhatsApp us a photo.",
    // Tyre finder
    'tf.sub': 'Printed on your tyre sidewall, e.g. 195/65R15 — pick each number below.',
    'tf.width': 'Width',
    'tf.profile': 'Profile',
    'tf.rim': 'Rim Size',
    'tf.check': 'Check Availability —',
    'tf.selectAll': 'Select all three numbers to check stock on WhatsApp',
    // Product grid
    'pg.all': 'All',
    'pg.passenger': 'Passenger',
    'pg.suv': 'SUV / 4x4',
    'pg.performance': 'Performance',
    'pg.commercial': 'Commercial',
    'pg.rims': 'Rims',
    'pg.allBrands': 'All brands',
    'pg.popular': 'Popular',
    'pg.confirm': 'Confirm Stock & Price',
    'pg.emptyTitle': "Don't see your size or brand?",
    'pg.emptySub': "We stock 90+ brands — far more than this page shows. Message us what you drive and we'll send you options with prices.",
    'pg.askWa': 'Ask on WhatsApp',
    // Stats & value props
    'stats.brands': 'Tyre Brands',
    'stats.years': 'Years Experience',
    'stats.branches': 'Branches',
    'vp.qualityTitle': 'Quality First',
    'vp.qualityText': 'Only genuine tyres from authorized channels — no seconds, no fakes.',
    'vp.waitTitle': 'While-You-Wait Service',
    'vp.waitText': 'Most jobs done in under an hour with computerized equipment.',
    'vp.priceTitle': 'Honest Pricing',
    'vp.priceText': 'Clear price ranges up front. Options for every budget, no pressure.',
    'vp.trustTitle': 'Trust & Reliability',
    'vp.trustText': '20+ years serving Wah Cantt and Islamabad, two full-service branches.',
    // Anatomy footer note
    'anatomy.note': "Tap each part of the code — it's all printed on your tyre's sidewall. Not sure what yours says? Send us a photo on WhatsApp.",
    // Services page
    'svc.h1pre': 'Services & ',
    'svc.h1hl': 'Prices',
    'svc.intro': 'Every price below is a real range, not a teaser. The exact quote depends on your vehicle and tyre choice — WhatsApp us for a fixed price in minutes.',
    'svc.pricePre': 'Price ',
    'svc.priceHl': 'List',
    'svc.bandHeading': 'Not sure what you need?',
    'svc.bandSub': "Describe the problem on WhatsApp — vibration, pulling, worn tyres — and we'll tell you what it needs and what it costs.",
    // Products page
    'prod.h1pre': 'Tyres & ',
    'prod.h1hl': 'Rims',
    'prod.intro': "A sample of what's on our shelves — 90+ brands in stock across both branches. Every price is confirmed on WhatsApp before you drive in.",
    'prod.bandHeading': 'Want it fitted today?',
    'prod.bandSub': "Confirm stock on WhatsApp, drive in, and we'll have you back on the road within the hour.",
    // About page band
    'about.bandHeading': 'Twenty years of trust, one message away',
    'about.bandSub': "Tell us what you drive — we'll take care of the rest.",
    // Open-now indicator
    'open.now': 'Open now — till 9pm',
    'open.closed': 'Closed — opens 9am',
    // DOT checker
    'dot.title': 'How old is your tyre?',
    'dot.sub': 'Enter the 4 digits after "DOT" on your sidewall, e.g. 2325.',
    'dot.placeholder': 'e.g. 2325',
    'dot.check': 'Check Age',
    'dot.invalid': 'Enter exactly 4 digits — week (01–53) then year, like 2325.',
    'dot.future': 'That code is in the future — double-check the digits.',
    'dot.madeIn': 'Made in week',
    'dot.of': 'of',
    'dot.ageIs': 'Tyre age:',
    'dot.years': 'years',
    'dot.months': 'months',
    'dot.freshVerdict': 'Fresh stock — perfectly fine to buy and use.',
    'dot.okVerdict': 'Usable, but inspect the rubber for cracks — and don’t pay new-tyre price for it.',
    'dot.oldVerdict': 'Over 5 years old — rubber hardens with age. Plan a replacement soon, whatever the tread looks like.',
    // Upsize calculator
    'up.title': 'Rim Upsize Calculator',
    'up.sub': 'Upgrading your rims? Find the tyre size that keeps your speedometer honest.',
    'up.current': 'Current tyre size',
    'up.targetRim': 'New rim size',
    'up.results': 'Best matches for',
    'up.diff': 'diameter change',
    'up.perfect': 'Perfect match',
    'up.noResults': 'No safe match within 2% — that rim jump is too big for this tyre size. Ask us on WhatsApp.',
    'up.cta': 'WhatsApp This Upgrade',
  },
  ur: {
    // Nav
    'nav.home': 'ہوم',
    'nav.services': 'سروسز',
    'nav.products': 'پراڈکٹس',
    'nav.branches': 'برانچز',
    'nav.about': 'ہمارے بارے میں',
    'nav.contact': 'رابطہ',
    // Common CTAs
    'cta.whatsapp': 'واٹس ایپ',
    'cta.whatsappUs': 'ہمیں واٹس ایپ کریں',
    'cta.call': 'کال کریں',
    'cta.callNow': 'ابھی کال کریں',
    'cta.directions': 'راستہ دیکھیں',
    'cta.whatsappSize': 'واٹس ایپ پر اپنا ٹائر سائز بھیجیں',
    // Hero
    'hero.eyebrow': 'سڑک پر 20+ سال کا اعتماد',
    'hero.h1pre': 'واہ کینٹ اور ',
    'hero.h1highlight': 'بی-17 اسلام آباد',
    'hero.h1post': ' میں ٹائر شاپ',
    'hero.sub': '90+ برانڈز اسٹاک میں موجود۔ فٹنگ، 3D الائنمنٹ اور بیلنسنگ — آپ کے سامنے، آپ کے انتظار میں۔ روزانہ صبح 9 سے رات 9 بجے تک کھلے ہیں۔',
    'hero.chipYears': '20+ سال کا تجربہ',
    'hero.chipBranches': '2 برانچز',
    'hero.chipBrands': '90+ ٹائر برانڈز',
    // Section headings
    'sec.findSizePre': 'اپنا ',
    'sec.findSizeHl': 'ٹائر سائز تلاش کریں',
    'sec.servicesPre': 'مکمل ',
    'sec.servicesHl': 'وہیل کیئر',
    'sec.servicesSub': 'چھ سروسز، دو برانچز، ایک ہی معیار: آپ کے انتظار میں، پوری ذمہ داری سے۔',
    'sec.vehiclePre': 'آپ کی گاڑی کے لیے ',
    'sec.vehicleHl': 'ٹائر',
    'sec.vehicleSub': 'مہران سے لینڈ کروزر تک — اپنی گاڑی تلاش کریں اور فیکٹری سائز، صحیح ٹائر کی قسم اور ہماری تجویز کردہ برانڈز دیکھیں۔',
    'sec.anatomyPre': 'اپنے ٹائر کو ',
    'sec.anatomyHl': 'ماہر کی طرح پڑھیں',
    'sec.anatomySub': 'ٹائر کی سائیڈ وال پر ہر نشان کا ایک مطلب ہے — سائز، رفتار، وزن، حتیٰ کہ بننے کا ہفتہ بھی۔ ہر ایک پر ٹیپ کر کے سمجھیں۔',
    'sec.branchesPre': 'دو برانچز، ',
    'sec.branchesHl': 'ایک ہی معیار',
    'sec.reviewsPre': 'گاہک ',
    'sec.reviewsHl': 'کیا کہتے ہیں',
    // CTA band
    'band.heading': 'آج ٹائر چاہییں؟',
    'band.sub': 'ہم رات 9 بجے تک کھلے ہیں — اپنا سائز میسج کریں اور تشریف لے آئیں۔',
    // Footer
    'footer.services': 'سروسز',
    'footer.branches': 'برانچز',
    'footer.quickLinks': 'فوری لنکس',
    'footer.blurb': '90+ ٹائر برانڈز، فٹنگ، بیلنسنگ اور 3D الائنمنٹ — 20 سال سے زائد عرصے سے واہ کینٹ اور اسلام آباد کی خدمت میں۔',
    // Quote form
    'form.fullName': 'پورا نام',
    'form.phone': 'فون نمبر',
    'form.email': 'ای میل',
    'form.optional': '(اختیاری)',
    'form.service': 'مطلوبہ سروس',
    'form.chooseService': 'سروس منتخب کریں',
    'form.other': 'دیگر / معلوم نہیں',
    'form.message': 'پیغام',
    'form.messagePlaceholder': 'گاڑی کا ماڈل، ٹائر سائز (اگر معلوم ہو) اور آپ کو کیا چاہیے…',
    'form.submit': 'قیمت معلوم کریں',
    'form.sending': 'بھیجا جا رہا ہے…',
    'form.successTitle': '✓ پیغام موصول ہو گیا',
    'form.successSub': 'ہم کھلنے کے اوقات میں آپ کو کال کریں گے۔ جلدی جواب چاہیے؟',
    'form.continueWa': 'واٹس ایپ پر جاری رکھیں',
    // Vehicle finder
    'vf.searchPlaceholder': 'اپنی گاڑی تلاش کریں — مثلاً کرولا، آلٹو، ہائی لکس…',
    'vf.all': 'تمام گاڑیاں',
    'vf.hatchback': 'ہیچ بیک',
    'vf.sedan': 'سیڈان',
    'vf.crossover': 'کراس اوور',
    'vf.suv': 'ایس یو وی / 4x4',
    'vf.pickup': 'پک اپ',
    'vf.jeep': 'جیپ / آف روڈ',
    'vf.van': 'وین',
    'vf.minitruck': 'منی ٹرک',
    'vf.tyreType': 'ٹائر کی قسم:',
    'vf.bestFor': 'موزوں برائے:',
    'vf.recommend': 'ہماری تجویز:',
    'vf.getPrices': 'قیمت معلوم کریں',
    'vf.emptyTitle': 'آپ کی گاڑی ہم جانتے ہیں — بس ابھی فہرست میں نہیں۔',
    'vf.emptySub': 'ہمیں گاڑی کا میک اور ماڈل (یا ٹائر سائیڈ وال کی تصویر) بھیجیں — ہم آپ کو صحیح سائز، آپشنز اور قیمتیں بتائیں گے۔',
    'vf.askWa': 'اپنی گاڑی کے بارے میں پوچھیں',
    'vf.keepTyping': 'فہرست مختصر کرنے کے لیے مزید ٹائپ کریں…',
    'vf.disclaimer': 'فیکٹری سائز دکھائے گئے ہیں — ہمیشہ ڈرائیور کے دروازے کے اسٹیکر یا موجودہ ٹائر کی سائیڈ وال سے تصدیق کریں۔ یقین نہ ہو تو واٹس ایپ پر تصویر بھیجیں۔',
    // Tyre finder
    'tf.sub': 'یہ آپ کے ٹائر کی سائیڈ وال پر لکھا ہوتا ہے، مثلاً 195/65R15 — نیچے ہر نمبر منتخب کریں۔',
    'tf.width': 'چوڑائی',
    'tf.profile': 'پروفائل',
    'tf.rim': 'رم سائز',
    'tf.check': 'اسٹاک چیک کریں —',
    'tf.selectAll': 'واٹس ایپ پر اسٹاک چیک کرنے کے لیے تینوں نمبر منتخب کریں',
    // Product grid
    'pg.all': 'تمام',
    'pg.passenger': 'پسنجر',
    'pg.suv': 'ایس یو وی / 4x4',
    'pg.performance': 'پرفارمنس',
    'pg.commercial': 'کمرشل',
    'pg.rims': 'رمز',
    'pg.allBrands': 'تمام برانڈز',
    'pg.popular': 'مقبول',
    'pg.confirm': 'اسٹاک اور قیمت کنفرم کریں',
    'pg.emptyTitle': 'اپنا سائز یا برانڈ نظر نہیں آ رہا؟',
    'pg.emptySub': 'ہمارے پاس 90+ برانڈز موجود ہیں — اس صفحے سے کہیں زیادہ۔ ہمیں اپنی گاڑی بتائیں، ہم قیمتوں کے ساتھ آپشنز بھیجیں گے۔',
    'pg.askWa': 'واٹس ایپ پر پوچھیں',
    // Stats & value props
    'stats.brands': 'ٹائر برانڈز',
    'stats.years': 'سال کا تجربہ',
    'stats.branches': 'برانچز',
    'vp.qualityTitle': 'معیار سب سے پہلے',
    'vp.qualityText': 'صرف اصلی ٹائر، مستند ذرائع سے — نہ سیکنڈز، نہ نقلی۔',
    'vp.waitTitle': 'آپ کے انتظار میں سروس',
    'vp.waitText': 'زیادہ تر کام کمپیوٹرائزڈ مشینوں سے ایک گھنٹے سے بھی کم وقت میں مکمل۔',
    'vp.priceTitle': 'دیانتدارانہ قیمتیں',
    'vp.priceText': 'قیمتیں پہلے سے واضح۔ ہر بجٹ کے لیے آپشن، کوئی دباؤ نہیں۔',
    'vp.trustTitle': 'اعتماد اور بھروسا',
    'vp.trustText': 'واہ کینٹ اور اسلام آباد میں 20+ سال کی خدمت، دو مکمل برانچز۔',
    // Anatomy footer note
    'anatomy.note': 'کوڈ کے ہر حصے پر ٹیپ کریں — یہ سب آپ کے ٹائر کی سائیڈ وال پر لکھا ہے۔ اپنے ٹائر کا کوڈ سمجھ نہ آئے تو واٹس ایپ پر تصویر بھیج دیں۔',
    // Services page
    'svc.h1pre': 'سروسز اور ',
    'svc.h1hl': 'قیمتیں',
    'svc.intro': 'نیچے دی گئی ہر قیمت اصل رینج ہے، محض دکھاوا نہیں۔ حتمی قیمت آپ کی گاڑی اور ٹائر کے انتخاب پر منحصر ہے — چند منٹ میں پکی قیمت کے لیے ہمیں واٹس ایپ کریں۔',
    'svc.pricePre': 'قیمتوں کی ',
    'svc.priceHl': 'فہرست',
    'svc.bandHeading': 'سمجھ نہیں آ رہا کیا چاہیے؟',
    'svc.bandSub': 'مسئلہ واٹس ایپ پر بتائیں — تھرتھراہٹ، گاڑی کا ایک طرف کھنچنا، گھسے ہوئے ٹائر — ہم بتائیں گے کہ کیا کرانا ہے اور کتنے کا۔',
    // Products page
    'prod.h1pre': 'ٹائر اور ',
    'prod.h1hl': 'رمز',
    'prod.intro': 'ہماری شیلف کا ایک نمونہ — دونوں برانچوں میں 90+ برانڈز اسٹاک میں۔ آنے سے پہلے ہر قیمت واٹس ایپ پر کنفرم کی جاتی ہے۔',
    'prod.bandHeading': 'آج ہی فٹ کروانا ہے؟',
    'prod.bandSub': 'واٹس ایپ پر اسٹاک کنفرم کریں، تشریف لائیں، اور ایک گھنٹے کے اندر واپس سڑک پر ہوں۔',
    // About page band
    'about.bandHeading': 'بیس سال کا اعتماد، صرف ایک میسج کی دوری پر',
    'about.bandSub': 'بس بتائیں کہ آپ کیا چلاتے ہیں — باقی ہم سنبھال لیں گے۔',
    // Open-now indicator
    'open.now': 'ابھی کھلا ہے — رات 9 بجے تک',
    'open.closed': 'بند ہے — صبح 9 بجے کھلے گا',
    // DOT checker
    'dot.title': 'آپ کا ٹائر کتنا پرانا ہے؟',
    'dot.sub': 'سائیڈ وال پر "DOT" کے بعد والے 4 ہندسے لکھیں، مثلاً 2325۔',
    'dot.placeholder': 'مثلاً 2325',
    'dot.check': 'عمر چیک کریں',
    'dot.invalid': 'بالکل 4 ہندسے لکھیں — پہلے ہفتہ (01–53) پھر سال، جیسے 2325۔',
    'dot.future': 'یہ کوڈ مستقبل کا بن رہا ہے — ہندسے دوبارہ چیک کریں۔',
    'dot.madeIn': 'بنایا گیا: ہفتہ',
    'dot.of': '،سال',
    'dot.ageIs': 'ٹائر کی عمر:',
    'dot.years': 'سال',
    'dot.months': 'مہینے',
    'dot.freshVerdict': 'تازہ اسٹاک — خریدنے اور استعمال کے لیے بالکل ٹھیک۔',
    'dot.okVerdict': 'قابلِ استعمال، مگر ربڑ میں دراڑیں چیک کریں — اور اس کی نئے ٹائر والی قیمت نہ دیں۔',
    'dot.oldVerdict': '5 سال سے پرانا — ربڑ وقت کے ساتھ سخت ہو جاتا ہے۔ ٹریڈ جیسا بھی ہو، جلد تبدیلی کا سوچیں۔',
    // Upsize calculator
    'up.title': 'رم اپ سائز کیلکولیٹر',
    'up.sub': 'رم اپ گریڈ کر رہے ہیں؟ وہ ٹائر سائز نکالیں جو آپ کا اسپیڈومیٹر درست رکھے۔',
    'up.current': 'موجودہ ٹائر سائز',
    'up.targetRim': 'نیا رم سائز',
    'up.results': 'بہترین میچ برائے',
    'up.diff': 'قطر میں فرق',
    'up.perfect': 'بہترین میچ',
    'up.noResults': '2% کے اندر کوئی محفوظ میچ نہیں — یہ رم جمپ اس ٹائر سائز کے لیے بہت بڑا ہے۔ واٹس ایپ پر پوچھیں۔',
    'up.cta': 'یہ اپ گریڈ واٹس ایپ کریں',
  },
} as const

export type DictKey = keyof (typeof dict)['en']

type LangContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: DictKey) => string
}

const LangContext = createContext<LangContextValue>({
  lang: 'en',
  setLang: () => {},
  t: (key) => dict.en[key],
})

const STORAGE_KEY = 'zaman-lang'

// External store so language survives navigation and syncs across the tree.
// SSR always snapshots 'en'; the saved preference applies after hydration.
let currentLang: Lang = 'en'
let initialized = false
const listeners = new Set<() => void>()

const langStore = {
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  getSnapshot: () => currentLang,
  getServerSnapshot: (): Lang => 'en',
  set(next: Lang) {
    currentLang = next
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // private mode — preference just won't persist
    }
    listeners.forEach((listener) => listener())
  },
  init() {
    if (initialized) return
    initialized = true
    try {
      if (localStorage.getItem(STORAGE_KEY) === 'ur') langStore.set('ur')
    } catch {
      // ignore
    }
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    langStore.subscribe,
    langStore.getSnapshot,
    langStore.getServerSnapshot,
  )

  useEffect(() => {
    langStore.init()
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr'
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    langStore.set(next)
  }, [])

  const t = useCallback((key: DictKey) => dict[lang][key] ?? dict.en[key], [lang])

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

// Drop-in translated text for server-component JSX.
export function T({ k }: { k: DictKey }) {
  const { t } = useLang()
  return <>{t(k)}</>
}

export function LangToggle() {
  const { lang, setLang } = useLang()
  return (
    <button
      onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
      aria-label={lang === 'en' ? 'اردو میں دیکھیں' : 'Switch to English'}
      className="border-line hover:border-accent hover:text-accent min-h-11 rounded-xl border px-3 text-sm font-semibold text-white transition-colors"
    >
      {lang === 'en' ? 'اردو' : 'EN'}
    </button>
  )
}

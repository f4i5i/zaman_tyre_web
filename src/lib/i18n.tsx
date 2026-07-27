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

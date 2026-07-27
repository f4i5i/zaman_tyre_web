'use client'

import { useState } from 'react'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

import { useLang, type Lang } from '@/lib/i18n'

type LText = { en: string; ur: string }

type Marking = {
  id: string
  token: string
  label: LText
  meaning: LText
  detail: LText
}

// Example sidewall: 195/65R15 91V, DOT week 23 of 2025.
const primary: Marking[] = [
  {
    id: 'width',
    token: '195',
    label: { en: 'Tread Width', ur: 'ٹریڈ کی چوڑائی' },
    meaning: {
      en: 'The tyre’s width in millimetres — here, 195 mm across the tread.',
      ur: 'ٹائر کی چوڑائی ملی میٹر میں — یہاں ٹریڈ کی چوڑائی 195 ملی میٹر ہے۔',
    },
    detail: {
      en: 'Wider tyres grip better in corners but cost a little fuel and money. Stick to the width your car’s manufacturer recommends unless you’re upgrading rims too.',
      ur: 'چوڑے ٹائر موڑ پر بہتر گرفت دیتے ہیں مگر تھوڑا زیادہ پیٹرول اور پیسہ خرچ کراتے ہیں۔ جب تک رم بھی اپ گریڈ نہ کریں، گاڑی ساز کمپنی کی تجویز کردہ چوڑائی پر ہی رہیں۔',
    },
  },
  {
    id: 'profile',
    token: '65',
    label: { en: 'Aspect Ratio', ur: 'اسپیکٹ ریشو' },
    meaning: {
      en: 'Sidewall height as a percentage of the width — 65% of 195 mm ≈ 127 mm tall.',
      ur: 'سائیڈ وال کی اونچائی، چوڑائی کے فیصد میں — 195 کا 65% یعنی تقریباً 127 ملی میٹر۔',
    },
    detail: {
      en: 'A lower number (45, 50) looks sporty and steers sharper but rides firmer and risks rim damage on potholes. Higher numbers ride softer — better for Pakistani roads.',
      ur: 'کم نمبر (45، 50) اسپورٹی لگتا ہے اور اسٹیئرنگ تیز ہوتی ہے، مگر سواری سخت اور گڑھوں پر رم خراب ہونے کا خطرہ۔ زیادہ نمبر نرم سواری دیتا ہے — پاکستانی سڑکوں کے لیے بہتر۔',
    },
  },
  {
    id: 'construction',
    token: 'R',
    label: { en: 'Radial', ur: 'ریڈیل ساخت' },
    meaning: {
      en: 'How the internal plies are built. R = radial — the modern standard.',
      ur: 'اندرونی پلائیز کی بناوٹ۔ R یعنی ریڈیل — آج کا معیاری طریقہ۔',
    },
    detail: {
      en: 'Radial tyres run cooler, last longer and ride better than old bias-ply designs. Practically every passenger tyre we sell is radial.',
      ur: 'ریڈیل ٹائر کم گرم ہوتے ہیں، زیادہ چلتے ہیں اور پرانی بائس پلائی ساخت سے بہتر سواری دیتے ہیں۔ ہمارے تقریباً تمام پسنجر ٹائر ریڈیل ہیں۔',
    },
  },
  {
    id: 'rim',
    token: '15',
    label: { en: 'Rim Diameter', ur: 'رم کا سائز' },
    meaning: {
      en: 'The wheel size this tyre fits, in inches — this one fits a 15" rim.',
      ur: 'یہ ٹائر جس رم پر فٹ ہوتا ہے، انچ میں — یہ والا 15 انچ رم کے لیے ہے۔',
    },
    detail: {
      en: 'This must exactly match your rim. Changing rim size means changing tyre size too — we’ll calculate the right combination so your speedometer stays accurate.',
      ur: 'یہ آپ کے رم سے بالکل میچ ہونا چاہیے۔ رم بدلیں تو ٹائر سائز بھی بدلتا ہے — ہم صحیح کمبی نیشن نکال دیتے ہیں تاکہ اسپیڈومیٹر درست رہے۔',
    },
  },
  {
    id: 'load',
    token: '91',
    label: { en: 'Load Index', ur: 'لوڈ انڈیکس' },
    meaning: {
      en: 'How much weight one tyre can safely carry — 91 means 615 kg per tyre.',
      ur: 'ایک ٹائر کتنا وزن محفوظ طریقے سے اٹھا سکتا ہے — 91 یعنی 615 کلوگرام فی ٹائر۔',
    },
    detail: {
      en: 'Common values: 82 = 475 kg, 91 = 615 kg, 100 = 800 kg. Never fit a lower load index than your car requires — especially on loaded SUVs, pickups and vans.',
      ur: 'عام نمبر: 82 = 475 کلو، 91 = 615 کلو، 100 = 800 کلو۔ گاڑی کی ضرورت سے کم لوڈ انڈیکس کبھی نہ لگوائیں — خاص طور پر لدی ہوئی SUV، پک اپ اور وین پر۔',
    },
  },
  {
    id: 'speed',
    token: 'V',
    label: { en: 'Speed Rating', ur: 'رفتار ریٹنگ' },
    meaning: {
      en: 'The maximum safe sustained speed — V means up to 240 km/h.',
      ur: 'زیادہ سے زیادہ محفوظ رفتار — V یعنی 240 کلومیٹر فی گھنٹہ تک۔',
    },
    detail: {
      en: 'Common ratings: T = 190 km/h, H = 210 km/h, V = 240 km/h, W = 270 km/h. Fit at least what your car came with; a higher rating is always safe.',
      ur: 'عام ریٹنگز: T = 190، H = 210، V = 240، W = 270 کلومیٹر فی گھنٹہ۔ کم از کم وہی ریٹنگ لگوائیں جو گاڑی کے ساتھ آئی تھی؛ زیادہ ریٹنگ ہمیشہ محفوظ ہے۔',
    },
  },
]

const secondary: Marking[] = [
  {
    id: 'dot',
    token: 'DOT ··· 2325',
    label: { en: 'Manufacture Date', ur: 'تیاری کی تاریخ' },
    meaning: {
      en: 'The last 4 digits are week + year: 2325 = week 23 of 2025.',
      ur: 'آخری 4 ہندسے ہفتہ + سال ہیں: 2325 یعنی 2025 کا 23واں ہفتہ۔',
    },
    detail: {
      en: 'Rubber ages even in storage. Always check this before buying — we show you the DOT date on every tyre, and never sell old stock as fresh. Avoid tyres older than a couple of years at purchase.',
      ur: 'ربڑ گودام میں پڑے پڑے بھی پرانا ہوتا ہے۔ خریدنے سے پہلے یہ ضرور دیکھیں — ہم ہر ٹائر کی DOT تاریخ دکھاتے ہیں اور پرانا مال نیا بنا کر کبھی نہیں بیچتے۔ خریداری کے وقت دو تین سال سے پرانے ٹائر سے پرہیز کریں۔',
    },
  },
  {
    id: 'treadwear',
    token: 'TREADWEAR 400',
    label: { en: 'Treadwear Rating', ur: 'ٹریڈ ویئر ریٹنگ' },
    meaning: {
      en: 'Relative tyre life — higher lasts longer. 400 lasts twice as long as 200.',
      ur: 'ٹائر کی نسبتی عمر — نمبر جتنا زیادہ، ٹائر اتنا زیادہ چلے گا۔ 400 والا 200 سے دگنا چلتا ہے۔',
    },
    detail: {
      en: 'Long-life touring tyres run 400–600. Sporty, grippy tyres run 200–300. Pick by how many kilometres you drive per year.',
      ur: 'لمبی عمر والے ٹورنگ ٹائر 400–600 میں آتے ہیں۔ اسپورٹی، زیادہ گرفت والے 200–300 میں۔ سال میں جتنے کلومیٹر چلاتے ہیں، اسی حساب سے انتخاب کریں۔',
    },
  },
  {
    id: 'ms',
    token: 'M+S',
    label: { en: 'Mud & Snow', ur: 'کیچڑ اور برف' },
    meaning: {
      en: 'The tread is designed to bite in mud and light snow.',
      ur: 'یہ ٹریڈ کیچڑ اور ہلکی برف میں گرفت کے لیے بنایا گیا ہے۔',
    },
    detail: {
      en: 'Useful for Murree trips and hilly northern roads. For serious off-road, look for A/T (all-terrain) or M/T (mud-terrain) patterns instead.',
      ur: 'مری اور شمالی پہاڑی سڑکوں کے لیے مفید۔ سخت آف روڈنگ کے لیے A/T (آل ٹیرین) یا M/T (مڈ ٹیرین) پیٹرن دیکھیں۔',
    },
  },
  {
    id: 'pressure',
    token: 'MAX 44 PSI',
    label: { en: 'Max Pressure', ur: 'زیادہ سے زیادہ ہوا' },
    meaning: {
      en: 'The most air the tyre can hold — NOT your daily pressure.',
      ur: 'ٹائر زیادہ سے زیادہ جتنی ہوا برداشت کر سکتا ہے — یہ روزانہ کی ہوا نہیں ہے۔',
    },
    detail: {
      en: 'Your daily pressure is on the sticker inside the driver’s door (usually 30–35 psi). Over-inflating to the max wears the centre of the tread and ruins the ride.',
      ur: 'روزانہ کی ہوا ڈرائیور کے دروازے کے اندر والے اسٹیکر پر لکھی ہوتی ہے (عموماً 30–35 psi)۔ زیادہ سے زیادہ حد تک ہوا بھرنے سے ٹریڈ کا درمیانی حصہ گھستا ہے اور سواری خراب ہوتی ہے۔',
    },
  },
]

function TyreGraphic({ spinning }: { spinning: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 200 200"
      className="mx-auto w-56 md:w-72"
      animate={spinning ? { rotate: 360 } : undefined}
      transition={spinning ? { duration: 24, repeat: Infinity, ease: 'linear' } : undefined}
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="95" fill="#1c1c21" stroke="#26262c" strokeWidth="2" />
      {/* Tread blocks */}
      {Array.from({ length: 24 }, (_, i) => {
        const angle = (i * 15 * Math.PI) / 180
        const x1 = 100 + Math.cos(angle) * 82
        const y1 = 100 + Math.sin(angle) * 82
        const x2 = 100 + Math.cos(angle) * 95
        const y2 = 100 + Math.sin(angle) * 95
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0e0e10" strokeWidth="6" />
        )
      })}
      <circle cx="100" cy="100" r="78" fill="none" stroke="#26262c" strokeWidth="1.5" />
      {/* Sidewall text on a circular path */}
      <defs>
        <path id="sidewall-circle" d="M 100,100 m -66,0 a 66,66 0 1,1 132,0 a 66,66 0 1,1 -132,0" />
      </defs>
      <text fontSize="11.5" fill="#9a9aa0" fontFamily="monospace" letterSpacing="2.5">
        <textPath href="#sidewall-circle">
          195/65R15 91V · DOT 2325 · TREADWEAR 400 · M+S ·
        </textPath>
      </text>
      {/* Rim */}
      <circle cx="100" cy="100" r="52" fill="#26262c" />
      <circle cx="100" cy="100" r="50" fill="#16161a" stroke="#ffd200" strokeWidth="1.5" />
      {Array.from({ length: 5 }, (_, i) => {
        const angle = ((i * 72 - 90) * Math.PI) / 180
        const x = 100 + Math.cos(angle) * 30
        const y = 100 + Math.sin(angle) * 30
        return <circle key={i} cx={x} cy={y} r="7" fill="#0e0e10" />
      })}
      <circle cx="100" cy="100" r="10" fill="#ffd200" />
    </motion.svg>
  )
}

export function TyreAnatomy() {
  const { t, lang } = useLang()
  const [active, setActive] = useState<Marking>(primary[0])
  const reducedMotion = useReducedMotion()
  const L = (text: { en: string; ur: string }) => text[lang as Lang]

  const tokenButton = (m: Marking, size: 'lg' | 'sm') => (
    <button
      key={m.id}
      onClick={() => setActive(m)}
      aria-pressed={active.id === m.id}
      className={`rounded-lg border font-mono transition-all duration-200 ${
        size === 'lg' ? 'min-h-12 px-3 text-xl font-bold md:px-4 md:text-3xl' : 'min-h-11 px-3 text-xs md:text-sm'
      } ${
        active.id === m.id
          ? 'border-accent bg-accent text-base shadow-glow'
          : 'border-line bg-base-2 hover:border-accent/50 text-white'
      }`}
      dir="ltr"
    >
      {m.token}
    </button>
  )

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[20rem_1fr]">
      <div className="hidden lg:block">
        <TyreGraphic spinning={!reducedMotion} />
      </div>

      <div>
        {/* Primary sidewall code */}
        <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
          {primary.map((m) => tokenButton(m, 'lg'))}
        </div>
        {/* Secondary markings */}
        <div className="mt-3 flex flex-wrap gap-1.5 md:gap-2">
          {secondary.map((m) => tokenButton(m, 'sm'))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="border-line bg-base-2 mt-6 rounded-2xl border p-6"
          >
            <p className="text-accent text-xs font-bold tracking-widest uppercase">
              {L(active.label)}
            </p>
            <p className="mt-2 font-semibold text-white">{L(active.meaning)}</p>
            <p className="text-muted mt-3 text-sm leading-relaxed">{L(active.detail)}</p>
          </motion.div>
        </AnimatePresence>

        <p className="text-muted mt-4 text-xs">{t('anatomy.note')}</p>
      </div>
    </div>
  )
}

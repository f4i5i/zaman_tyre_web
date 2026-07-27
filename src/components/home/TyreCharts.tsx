'use client'

import { useLang } from '@/lib/i18n'

// Full reference charts for the "Know Your Tyre" section. Native <details>
// keeps them collapsed by default so the page stays scannable.

type LText = { en: string; ur: string }

const speedRatings: { symbol: string; kmh: number; use: LText }[] = [
  { symbol: 'L', kmh: 120, use: { en: 'Off-road / light truck', ur: 'آف روڈ / لائٹ ٹرک' } },
  { symbol: 'M', kmh: 130, use: { en: 'Spare tyres', ur: 'اسپیئر ٹائر' } },
  { symbol: 'N', kmh: 140, use: { en: 'Spare tyres', ur: 'اسپیئر ٹائر' } },
  { symbol: 'P', kmh: 150, use: { en: 'Light truck', ur: 'لائٹ ٹرک' } },
  { symbol: 'Q', kmh: 160, use: { en: 'Winter / off-road', ur: 'سردیوں / آف روڈ' } },
  { symbol: 'R', kmh: 170, use: { en: 'Light truck', ur: 'لائٹ ٹرک' } },
  { symbol: 'S', kmh: 180, use: { en: 'Small city cars', ur: 'چھوٹی سٹی کاریں' } },
  { symbol: 'T', kmh: 190, use: { en: 'Economy sedans & hatchbacks', ur: 'اکانومی سیڈان اور ہیچ بیک' } },
  { symbol: 'U', kmh: 200, use: { en: 'Sedans', ur: 'سیڈان' } },
  { symbol: 'H', kmh: 210, use: { en: 'Most sedans & crossovers', ur: 'زیادہ تر سیڈان اور کراس اوور' } },
  { symbol: 'V', kmh: 240, use: { en: 'Sporty sedans', ur: 'اسپورٹی سیڈان' } },
  { symbol: 'W', kmh: 270, use: { en: 'Performance cars', ur: 'پرفارمنس کاریں' } },
  { symbol: 'Y', kmh: 300, use: { en: 'Supercars', ur: 'سپر کاریں' } },
  { symbol: '(Y)', kmh: 300, use: { en: 'Above 300 km/h', ur: '300 کلومیٹر فی گھنٹہ سے زیادہ' } },
]

// Standard ETRTO load index → kg per tyre (60–120 covers city cars to pickups).
const loadIndices: [number, number][] = [
  [60, 250], [61, 257], [62, 265], [63, 272], [64, 280], [65, 290], [66, 300],
  [67, 307], [68, 315], [69, 325], [70, 335], [71, 345], [72, 355], [73, 365],
  [74, 375], [75, 387], [76, 400], [77, 412], [78, 425], [79, 437], [80, 450],
  [81, 462], [82, 475], [83, 487], [84, 500], [85, 515], [86, 530], [87, 545],
  [88, 560], [89, 580], [90, 600], [91, 615], [92, 630], [93, 650], [94, 670],
  [95, 690], [96, 710], [97, 730], [98, 750], [99, 775], [100, 800], [101, 825],
  [102, 850], [103, 875], [104, 900], [105, 925], [106, 950], [107, 975],
  [108, 1000], [109, 1030], [110, 1060], [111, 1090], [112, 1120], [113, 1150],
  [114, 1180], [115, 1215], [116, 1250], [117, 1285], [118, 1320], [119, 1360],
  [120, 1400],
]

const plyRatings: { pr: string; range: string; use: LText }[] = [
  { pr: '4PR', range: 'B', use: { en: 'Passenger cars — standard duty', ur: 'پسنجر کاریں — عام استعمال' } },
  { pr: '6PR', range: 'C', use: { en: 'Vans, Bolan/Ravi, light commercial', ur: 'وین، بولان/راوی، ہلکی کمرشل' } },
  { pr: '8PR', range: 'D', use: { en: 'Loaded pickups & mini trucks', ur: 'لدی ہوئی پک اپ اور منی ٹرک' } },
  { pr: '10PR', range: 'E', use: { en: 'Heavy pickups, small trucks', ur: 'بھاری پک اپ، چھوٹے ٹرک' } },
  { pr: '12PR', range: 'F', use: { en: 'Commercial trucks', ur: 'کمرشل ٹرک' } },
  { pr: '14PR', range: 'G', use: { en: 'Heavy commercial', ur: 'بھاری کمرشل' } },
]

const ui = {
  speedTitle: { en: 'Speed Rating Chart', ur: 'رفتار ریٹنگ چارٹ' },
  speedSub: { en: 'Every symbol, from L to (Y)', ur: 'ہر علامت، L سے (Y) تک' },
  colSymbol: { en: 'Symbol', ur: 'علامت' },
  colSpeed: { en: 'Max Speed', ur: 'زیادہ سے زیادہ رفتار' },
  colUse: { en: 'Typical Use', ur: 'عام استعمال' },
  speedNote: {
    en: 'A "ZR" in the size (e.g. 245/40ZR18) also means 240 km/h+ capability. Never fit a lower rating than your car\u2019s original tyres.',
    ur: 'سائز میں "ZR" (مثلاً 245/40ZR18) کا مطلب بھی 240+ کلومیٹر فی گھنٹہ ہے۔ گاڑی کے اصل ٹائروں سے کم ریٹنگ کبھی نہ لگوائیں۔',
  },
  loadTitle: { en: 'Load Index Chart', ur: 'لوڈ انڈیکس چارٹ' },
  loadSub: { en: 'Index 60\u2013120 \u2192 weight per tyre (kg)', ur: 'انڈیکس 60–120 — وزن فی ٹائر (کلوگرام)' },
  loadNote: {
    en: 'Highlighted values are the most common in Pakistan: 82 (small cars), 91 (Corolla class), 100 (SUVs & pickups). Multiply by 4 for total vehicle capacity.',
    ur: 'نمایاں نمبر پاکستان میں سب سے عام ہیں: 82 (چھوٹی کاریں)، 91 (کرولا کلاس)، 100 (SUV اور پک اپ)۔ گاڑی کی کل گنجائش کے لیے 4 سے ضرب دیں۔',
  },
  plyTitle: { en: 'Plies & Load Range', ur: 'پلائیز اور لوڈ رینج' },
  plySub: { en: "What's inside the tyre — PR rating and construction", ur: 'ٹائر کے اندر کیا ہے — PR ریٹنگ اور ساخت' },
  colPly: { en: 'Ply Rating', ur: 'پلائی ریٹنگ' },
  colRange: { en: 'Load Range', ur: 'لوڈ رینج' },
  colBuilt: { en: 'Built For', ur: 'کس کے لیے بنا' },
  plyNote1: {
    en: 'The sidewall also lists the actual construction, e.g.',
    ur: 'سائیڈ وال پر اصل ساخت بھی لکھی ہوتی ہے، مثلاً',
  },
  plyNote2: {
    en: '\u2014 the layers of fabric and steel belts inside the rubber.',
    ur: '— یعنی ربڑ کے اندر کپڑے اور اسٹیل کی تہیں۔',
  },
  plyNote3: {
    en: 'More plies = stronger carcass for heavier loads, but a stiffer ride. Passenger cars don\u2019t need high PR \u2014 but vans, Bolan/Ravi and loaded pickups absolutely do. Fitting passenger tyres on a loading vehicle is a common (and dangerous) mistake.',
    ur: 'زیادہ پلائیز = زیادہ وزن کے لیے مضبوط ڈھانچہ، مگر سخت سواری۔ پسنجر کاروں کو زیادہ PR کی ضرورت نہیں — لیکن وین، بولان/راوی اور لدی ہوئی پک اپ کو لازماً ہے۔ لوڈنگ گاڑی پر پسنجر ٹائر لگوانا ایک عام (اور خطرناک) غلطی ہے۔',
  },
} as const

const commonLoads = new Set([82, 91, 100])

function Chart({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <details className="group border-line bg-base-2 rounded-2xl border">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="font-display block font-bold">{title}</span>
          <span className="text-muted block text-xs">{subtitle}</span>
        </span>
        <span className="text-accent text-xl transition-transform duration-200 group-open:rotate-45">+</span>
      </summary>
      <div className="px-6 pb-6">{children}</div>
    </details>
  )
}

export function TyreCharts() {
  const { lang } = useLang()
  const L = (text: LText) => text[lang]

  return (
    <div className="mx-auto mt-10 max-w-3xl space-y-4">
      <Chart title={L(ui.speedTitle)} subtitle={L(ui.speedSub)}>
        <div className="overflow-x-auto">
          <table className="text-start w-full min-w-[24rem] text-sm">
            <thead className="text-muted text-xs uppercase">
              <tr className="text-start">
                <th className="text-start py-2 pe-4 font-semibold">{L(ui.colSymbol)}</th>
                <th className="text-start py-2 pe-4 font-semibold">{L(ui.colSpeed)}</th>
                <th className="text-start py-2 font-semibold">{L(ui.colUse)}</th>
              </tr>
            </thead>
            <tbody>
              {speedRatings.map((r) => (
                <tr key={r.symbol} className="border-line border-t">
                  <td className="text-accent py-2 pe-4 font-mono font-bold" dir="ltr">{r.symbol}</td>
                  <td className="py-2 pe-4 whitespace-nowrap" dir="ltr">
                    {r.kmh} km/h{r.symbol === '(Y)' ? '+' : ''}
                  </td>
                  <td className="text-muted py-2">{L(r.use)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-muted mt-3 text-xs">{L(ui.speedNote)}</p>
      </Chart>

      <Chart title={L(ui.loadTitle)} subtitle={L(ui.loadSub)}>
        <div className="grid grid-cols-3 gap-x-4 sm:grid-cols-4 md:grid-cols-5" dir="ltr">
          {loadIndices.map(([index, kg]) => (
            <div
              key={index}
              className={`border-line flex justify-between border-b py-1.5 font-mono text-xs tabular-nums ${
                commonLoads.has(index) ? 'text-accent font-bold' : 'text-muted'
              }`}
            >
              <span>{index}</span>
              <span>{kg} kg</span>
            </div>
          ))}
        </div>
        <p className="text-muted mt-3 text-xs">{L(ui.loadNote)}</p>
      </Chart>

      <Chart title={L(ui.plyTitle)} subtitle={L(ui.plySub)}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[24rem] text-sm">
            <thead className="text-muted text-xs uppercase">
              <tr>
                <th className="text-start py-2 pe-4 font-semibold">{L(ui.colPly)}</th>
                <th className="text-start py-2 pe-4 font-semibold">{L(ui.colRange)}</th>
                <th className="text-start py-2 font-semibold">{L(ui.colBuilt)}</th>
              </tr>
            </thead>
            <tbody>
              {plyRatings.map((p) => (
                <tr key={p.pr} className="border-line border-t">
                  <td className="text-accent py-2 pe-4 font-mono font-bold" dir="ltr">{p.pr}</td>
                  <td className="py-2 pe-4 font-mono" dir="ltr">{p.range}</td>
                  <td className="text-muted py-2">{L(p.use)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-muted mt-4 space-y-2 text-xs leading-relaxed">
          <p>
            {L(ui.plyNote1)}{' '}
            <span className="text-white" dir="ltr">
              &quot;TREAD: 2 POLYESTER + 2 STEEL + 1 NYLON · SIDEWALL: 2 POLYESTER&quot;
            </span>{' '}
            {L(ui.plyNote2)}
          </p>
          <p>{L(ui.plyNote3)}</p>
        </div>
      </Chart>
    </div>
  )
}

// Full reference charts for the "Know Your Tyre" section. Native <details>
// keeps them collapsed by default so the page stays scannable.

const speedRatings = [
  { symbol: 'L', kmh: 120, use: 'Off-road / light truck' },
  { symbol: 'M', kmh: 130, use: 'Spare tyres' },
  { symbol: 'N', kmh: 140, use: 'Spare tyres' },
  { symbol: 'P', kmh: 150, use: 'Light truck' },
  { symbol: 'Q', kmh: 160, use: 'Winter / off-road' },
  { symbol: 'R', kmh: 170, use: 'Light truck' },
  { symbol: 'S', kmh: 180, use: 'Small city cars' },
  { symbol: 'T', kmh: 190, use: 'Economy sedans & hatchbacks' },
  { symbol: 'U', kmh: 200, use: 'Sedans' },
  { symbol: 'H', kmh: 210, use: 'Most sedans & crossovers' },
  { symbol: 'V', kmh: 240, use: 'Sporty sedans' },
  { symbol: 'W', kmh: 270, use: 'Performance cars' },
  { symbol: 'Y', kmh: 300, use: 'Supercars' },
  { symbol: '(Y)', kmh: 300, use: 'Above 300 km/h' },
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

const plyRatings = [
  { pr: '4PR', range: 'B', use: 'Passenger cars — standard duty' },
  { pr: '6PR', range: 'C', use: 'Vans, Bolan/Ravi, light commercial' },
  { pr: '8PR', range: 'D', use: 'Loaded pickups & mini trucks' },
  { pr: '10PR', range: 'E', use: 'Heavy pickups, small trucks' },
  { pr: '12PR', range: 'F', use: 'Commercial trucks' },
  { pr: '14PR', range: 'G', use: 'Heavy commercial' },
]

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
  return (
    <div className="mx-auto mt-10 max-w-3xl space-y-4">
      <Chart title="Speed Rating Chart" subtitle="Every symbol, from L to (Y)">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[24rem] text-left text-sm">
            <thead className="text-muted text-xs uppercase">
              <tr>
                <th className="py-2 pr-4 font-semibold">Symbol</th>
                <th className="py-2 pr-4 font-semibold">Max Speed</th>
                <th className="py-2 font-semibold">Typical Use</th>
              </tr>
            </thead>
            <tbody>
              {speedRatings.map((r) => (
                <tr key={r.symbol} className="border-line border-t">
                  <td className="text-accent py-2 pr-4 font-mono font-bold">{r.symbol}</td>
                  <td className="py-2 pr-4 whitespace-nowrap">{r.kmh} km/h{r.symbol === '(Y)' ? '+' : ''}</td>
                  <td className="text-muted py-2">{r.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-muted mt-3 text-xs">
          A &quot;ZR&quot; in the size (e.g. 245/40ZR18) also means 240 km/h+ capability. Never fit a
          lower rating than your car&apos;s original tyres.
        </p>
      </Chart>

      <Chart title="Load Index Chart" subtitle="Index 60–120 → weight per tyre (kg)">
        <div className="grid grid-cols-3 gap-x-4 sm:grid-cols-4 md:grid-cols-5">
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
        <p className="text-muted mt-3 text-xs">
          Highlighted values are the most common in Pakistan: 82 (small cars), 91 (Corolla class),
          100 (SUVs & pickups). Multiply by 4 for total vehicle capacity.
        </p>
      </Chart>

      <Chart title="Plies & Load Range" subtitle="What's inside the tyre — PR rating and construction">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[24rem] text-left text-sm">
            <thead className="text-muted text-xs uppercase">
              <tr>
                <th className="py-2 pr-4 font-semibold">Ply Rating</th>
                <th className="py-2 pr-4 font-semibold">Load Range</th>
                <th className="py-2 font-semibold">Built For</th>
              </tr>
            </thead>
            <tbody>
              {plyRatings.map((p) => (
                <tr key={p.pr} className="border-line border-t">
                  <td className="text-accent py-2 pr-4 font-mono font-bold">{p.pr}</td>
                  <td className="py-2 pr-4 font-mono">{p.range}</td>
                  <td className="text-muted py-2">{p.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-muted mt-4 space-y-2 text-xs leading-relaxed">
          <p>
            The sidewall also lists the actual construction, e.g.{' '}
            <span className="text-white">
              &quot;TREAD: 2 POLYESTER + 2 STEEL + 1 NYLON · SIDEWALL: 2 POLYESTER&quot;
            </span>
            — the layers of fabric and steel belts inside the rubber.
          </p>
          <p>
            More plies = stronger carcass for heavier loads, but a stiffer ride. Passenger cars
            don&apos;t need high PR — but vans, Bolan/Ravi and loaded pickups absolutely do.
            Fitting passenger tyres on a loading vehicle is a common (and dangerous) mistake.
          </p>
        </div>
      </Chart>
    </div>
  )
}

import { Globe2 } from 'lucide-react'
import { COMPANY, CONTAINER } from '@/lib/site'
import { Reveal } from '@/components/site/reveal'
import { WORLD_COUNTRY_PATHS } from './world-map-data'

// Highlighted key export & partner regions (ISO 3166-1 numeric IDs)
const ACTIVE_COUNTRY_IDS = new Set([
  // China (HQ)
  '156',
  // North America
  '840', '124', '484',
  // South America
  '076', '032', '152', '170', '604',
  // Europe
  '276', '250', '826', '380', '724', '528', '056', '756', '616', '752', '578', '208', '040', '372', '620', '203',
  // Africa
  '710', '818', '504', '566', '404', '012', '288', '834',
  // Asia & Middle East
  '392', '410', '356', '764', '704', '458', '360', '608', '784', '682', '792', '398',
  // Oceania
  '036', '554',
])

const HUBS = [
  { id: 'hq', label: 'Nanjing HQ (China)', x: 816.8, y: 184.5, lx: -4, ly: -22, w: 132, isHq: true },
  { id: 'na', label: 'North America', x: 237.3, y: 158.7, lx: 0, ly: -20, w: 108, isHq: false },
  { id: 'sa', label: 'South America', x: 358.1, y: 338.7, lx: 0, ly: 22, w: 108, isHq: false },
  { id: 'eu', label: 'Europe', x: 527.7, y: 121.0, lx: 0, ly: -20, w: 74, isHq: false },
  { id: 'af', label: 'Africa', x: 558.7, y: 284.7, lx: 0, ly: 22, w: 68, isHq: false },
  { id: 'as', label: 'Asia', x: 780.0, y: 244.7, lx: -18, ly: 22, w: 60, isHq: false },
  { id: 'oc', label: 'Oceania', x: 858.7, y: 375.7, lx: 0, ly: 22, w: 78, isHq: false },
] as const

const ROUTES = [
  // Nanjing -> Europe
  'M816.8,184.5 Q672,78 527.7,121.0',
  // Nanjing -> North America
  'M816.8,184.5 Q525,24 237.3,158.7',
  // Nanjing -> South America
  'M816.8,184.5 Q585,220 358.1,338.7',
  // Nanjing -> Africa
  'M816.8,184.5 Q685,222 558.7,284.7',
  // Nanjing -> Asia / SE Asia
  'M816.8,184.5 Q798,216 780.0,244.7',
  // Nanjing -> Oceania
  'M816.8,184.5 Q864,282 858.7,375.7',
] as const

export function GlobalPartnerSectors() {
  return (
    <section id="global-partner-sectors" className="bg-cream py-16 lg:py-22">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-forest-deep sm:text-4xl">
                Global Customer Network
              </h2>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                Exporting standardized botanical extracts, amino acids, and functional ingredients across six continents.
              </p>
            </div>
            <ul className="flex flex-wrap items-center gap-2" aria-label="Export markets">
              <li className="mr-1 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                <Globe2 className="size-4" aria-hidden="true" /> Markets:
              </li>
              {COMPANY.markets.map((m) => (
                <li key={m} className="rounded-full border border-sage bg-white px-3 py-1 text-xs font-semibold text-forest-deep">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={80} className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-sage bg-white p-3 sm:p-6 shadow-[0_18px_40px_-28px_rgba(22,54,26,0.22)]">
            <svg
              viewBox="0 0 1000 500"
              className="h-auto w-full"
              role="img"
              aria-label="Global customer export network map with country borders connecting Nanjing headquarters to North America, South America, Europe, Africa, Asia, and Oceania"
            >
              <defs>
                <radialGradient id="nl-map-glow" cx="80%" cy="38%" r="65%">
                  <stop offset="0%" stopColor="#1F4D2B" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#F7F5EE" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Clean ocean backdrop */}
              <rect width="1000" height="500" rx="18" fill="#F5F8F5" />
              <rect width="1000" height="500" rx="18" fill="url(#nl-map-glow)" />

              {/* Subtle latitude / longitude graticule */}
              <g stroke="#DCE6DC" strokeWidth="0.7" strokeDasharray="3 5">
                <line x1="20" y1="125" x2="980" y2="125" />
                <line x1="20" y1="250" x2="980" y2="250" />
                <line x1="20" y1="375" x2="980" y2="375" />
                <line x1="260" y1="20" x2="260" y2="480" />
                <line x1="500" y1="20" x2="500" y2="480" />
                <line x1="740" y1="20" x2="740" y2="480" />
              </g>

              {/* Accurate Natural Earth 110m country polygons (all 6 inhabited continents) */}
              <g stroke="#FFFFFF" strokeWidth="0.65" strokeLinejoin="round">
                {WORLD_COUNTRY_PATHS.map((country) => {
                  const isChina = country.id === '156'
                  const isActive = ACTIVE_COUNTRY_IDS.has(country.id)
                  return (
                    <path
                      key={country.id}
                      d={country.d}
                      fill={isChina ? '#87B58C' : isActive ? '#B8D4B6' : '#DCE7DA'}
                    >
                      {country.name ? <title>{country.name}</title> : null}
                    </path>
                  )
                })}
              </g>

              {/* Global Export Trade Routes radiating from Nanjing HQ */}
              <g fill="none" stroke="#1F4D2B" strokeWidth="1.9" strokeLinecap="round" strokeDasharray="5 5" opacity="0.78">
                {ROUTES.map((d, idx) => (
                  <path key={idx} d={d} />
                ))}
              </g>

              {/* Regional Nodes & Clean Non-Overlapping Labels */}
              {HUBS.map((hub) => (
                <g key={hub.id}>
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r={hub.isHq ? 13 : 10}
                    fill={hub.isHq ? '#D97706' : '#1F4D2B'}
                    opacity="0.2"
                  />
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r={hub.isHq ? 6 : 4.5}
                    fill={hub.isHq ? '#B45309' : '#1F4D2B'}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <g transform={`translate(${hub.x + hub.lx}, ${hub.y + hub.ly})`}>
                    <rect
                      x={-hub.w / 2}
                      y="-12"
                      width={hub.w}
                      height="21"
                      rx="10.5"
                      fill="#FFFFFF"
                      fillOpacity="0.96"
                      stroke={hub.isHq ? '#B45309' : '#9EC19B'}
                      strokeWidth="1.2"
                    />
                    <text
                      x="0"
                      y="2"
                      textAnchor="middle"
                      fill="#16361A"
                      fontSize="10.5"
                      fontWeight="600"
                      fontFamily="system-ui, -apple-system, sans-serif"
                    >
                      {hub.label}
                    </text>
                  </g>
                </g>
              ))}
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

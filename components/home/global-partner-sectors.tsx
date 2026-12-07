import { Globe2 } from 'lucide-react'
import { COMPANY, CONTAINER } from '@/lib/site'
import { Reveal } from '@/components/site/reveal'

const HUBS = [
  { id: 'hq', label: 'Nanjing HQ (China)', x: 736, y: 206, lx: -72, ly: 20, w: 136, isHq: true },
  { id: 'us', label: 'United States', x: 205, y: 175, lx: 0, ly: -18, w: 108, isHq: false },
  { id: 'eu', label: 'Europe', x: 515, y: 132, lx: 0, ly: -18, w: 92, isHq: false },
  { id: 'asia', label: 'Asia', x: 842, y: 184, lx: 22, ly: -20, w: 78, isHq: false },
  { id: 'sea', label: 'Southeast Asia', x: 752, y: 278, lx: 18, ly: 24, w: 112, isHq: false },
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
                Exporting standardized botanical extracts, amino acids, and functional ingredients worldwide.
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
          <div className="overflow-hidden rounded-3xl border border-sage bg-white p-4 sm:p-8 shadow-[0_18px_40px_-28px_rgba(22,54,26,0.22)]">
            <svg
              viewBox="0 0 1000 480"
              className="h-auto w-full"
              role="img"
              aria-label="Global customer export network map connecting Nanjing headquarters to Europe, the United States, Asia, and Southeast Asia"
            >
              <defs>
                <radialGradient id="nl-map-glow" cx="75%" cy="42%" r="60%">
                  <stop offset="0%" stopColor="#1F4D2B" stopOpacity="0.09" />
                  <stop offset="100%" stopColor="#F7F5EE" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1000" height="480" rx="18" fill="#FAF9F5" />
              <rect width="1000" height="480" rx="18" fill="url(#nl-map-glow)" />

              {/* Subtle latitude / longitude grid */}
              <g stroke="#DDE5DB" strokeWidth="0.8" strokeDasharray="3 5">
                <line x1="40" y1="120" x2="960" y2="120" />
                <line x1="40" y1="240" x2="960" y2="240" />
                <line x1="40" y1="360" x2="960" y2="360" />
                <line x1="250" y1="30" x2="250" y2="450" />
                <line x1="500" y1="30" x2="500" y2="450" />
                <line x1="750" y1="30" x2="750" y2="450" />
              </g>

              {/* Stylized vector world continents */}
              <g fill="#DCE7DA" stroke="#C1D5BF" strokeWidth="1.2" strokeLinejoin="round">
                {/* North America */}
                <path d="M85,95 L155,75 L255,82 L305,115 L292,158 L255,188 L230,218 L205,248 L188,242 L175,215 L145,192 L110,165 L80,132 Z" />
                {/* Greenland */}
                <path d="M312,55 L368,48 L382,78 L345,98 L315,82 Z" />
                {/* South America */}
                <path d="M238,262 L288,270 L328,312 L315,365 L282,422 L258,430 L245,388 L236,332 L222,292 Z" />
                {/* Europe */}
                <path d="M445,105 L498,78 L562,80 L592,108 L572,148 L528,162 L482,165 L452,148 L442,126 Z" />
                {/* Africa */}
                <path d="M452,182 L526,176 L576,204 L595,252 L568,324 L535,388 L502,385 L478,325 L452,268 L434,220 Z" />
                {/* Asia */}
                <path d="M585,92 L695,78 L815,92 L878,128 L868,176 L818,224 L765,248 L724,254 L676,232 L636,246 L602,216 L584,174 L574,132 Z" />
                {/* Japan / East Asia Islands */}
                <path d="M845,165 L864,172 L858,198 L840,204 L836,184 Z" />
                {/* Southeast Asia Archipelago */}
                <path d="M726,268 L758,272 L784,292 L762,306 L724,292 Z" />
                <path d="M792,286 L822,292 L832,308 L802,308 Z" />
                {/* Australia */}
                <path d="M782,334 L858,328 L898,358 L888,404 L836,416 L786,392 Z" />
              </g>

              {/* Export Trade Routes radiating from Nanjing HQ */}
              <g fill="none" stroke="#1F4D2B" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="6 6" opacity="0.72">
                {/* Nanjing -> Europe */}
                <path d="M736,206 Q625,105 515,132" />
                {/* Nanjing -> United States (trans-Pacific / global arc) */}
                <path d="M736,206 Q470,52 205,175" />
                {/* Nanjing -> Asia */}
                <path d="M736,206 Q792,168 842,184" />
                {/* Nanjing -> Southeast Asia */}
                <path d="M736,206 Q746,244 752,278" />
              </g>

              {/* Market Nodes & Clean Non-Overlapping Labels */}
              {HUBS.map((hub) => (
                <g key={hub.id}>
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r={hub.isHq ? 14 : 11}
                    fill={hub.isHq ? '#D97706' : '#1F4D2B'}
                    opacity="0.18"
                  />
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r={hub.isHq ? 6.5 : 5}
                    fill={hub.isHq ? '#B45309' : '#1F4D2B'}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <g transform={`translate(${hub.x + hub.lx}, ${hub.y + hub.ly})`}>
                    <rect
                      x={-hub.w / 2}
                      y="-13"
                      width={hub.w}
                      height="22"
                      rx="11"
                      fill="#FFFFFF"
                      stroke={hub.isHq ? '#B45309' : '#C1D5BF'}
                      strokeWidth="1.2"
                    />
                    <text
                      x="0"
                      y="2"
                      textAnchor="middle"
                      fill="#16361A"
                      fontSize="11"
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

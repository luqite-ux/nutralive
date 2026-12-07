import { CONTAINER, IMG } from '@/lib/site'
import { Reveal } from '@/components/site/reveal'

const ITEMS = [
  {
    id: 'lab',
    image: IMG.labHplc,
    alt: 'HPLC analytical instrument stack with a workstation in the NutraLive QC laboratory',
  },
  {
    id: 'factory',
    image: IMG.factory,
    alt: 'Stainless-steel extraction tanks in a bright production workshop',
  },
  {
    id: 'warehouse',
    image: IMG.warehouse,
    alt: 'Stacked 25 kg fiber drums on blue pallets in a warehouse',
  },
]

export function FacilityQcEvidence() {
  return (
    <section id="facility-qc-evidence" className="bg-white py-16 lg:py-22">
      <div className={CONTAINER}>
        <Reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-forest-deep sm:text-4xl">
            Production, laboratory and warehouse
          </h2>
        </Reveal>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {ITEMS.map((item, i) => (
            <li key={item.id}>
              <Reveal delay={i * 90} className="h-full">
                <div className="h-full overflow-hidden rounded-2xl border border-sage bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image || '/placeholder.svg'}
                    alt={item.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

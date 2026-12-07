import Link from 'next/link'
import { ArrowRight, Bone, Brain, Dumbbell, Eye, HeartPulse, Sparkles, type LucideIcon } from 'lucide-react'
import { SECTORS } from '@/lib/sectors'
import { getProducts } from '@/lib/catalog'
import type { SectorSlug } from '@/lib/products'
import { CONTAINER } from '@/lib/site'
import { Reveal } from '@/components/site/reveal'

export const SECTOR_ICONS: Record<SectorSlug, LucideIcon> = {
  'skin-care': Sparkles,
  'joint-health': Bone,
  'cardiovascular-health': HeartPulse,
  'cognition-improvement': Brain,
  'sports-nutrition': Dumbbell,
  'vision-protection': Eye,
}

const SECTOR_IMAGES: Record<SectorSlug, string> = {
  'skin-care':
    'https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/applications-v5/skin-care-e899bcdd.jpg',
  'joint-health':
    'https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/applications-v5/joint-health-4d43ab69.jpg',
  'cardiovascular-health':
    'https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/applications-v5/cardiovascular-health-bd31eb05.jpg',
  'cognition-improvement':
    'https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/applications-v5/cognition-improvement-d99332e9.jpg',
  'sports-nutrition':
    'https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/applications-v5/sports-nutrition-b4511490.jpg',
  'vision-protection':
    'https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/applications-v5/vision-protection-23dff067.jpg',
}

export async function HealthApplications() {
  const products = await getProducts('en')

  return (
    <section id="health-applications" className="bg-cream py-16 lg:py-22">
      <div className={CONTAINER}>
        <Reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-forest-deep sm:text-4xl">
            Applications
          </h2>
        </Reveal>
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SECTORS.map((s, i) => {
            const matched = products.filter((p) => p.sectors.includes(s.slug)).slice(0, 3)
            const bg = SECTOR_IMAGES[s.slug]
            return (
              <li key={s.slug}>
                <Reveal delay={(i % 3) * 70} className="h-full">
                  <article className="group relative flex min-h-[300px] h-full flex-col justify-end overflow-hidden rounded-2xl border border-sage/80 bg-forest-deep p-6 transition-all hover:-translate-y-1 hover:shadow-[0_22px_44px_-24px_rgba(16,38,21,0.55)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={bg}
                      alt={s.name}
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover object-[center_22%] transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D2312]/90 via-[#0D2312]/32 to-transparent" />

                    <div className="relative z-10 flex flex-col">
                      <h3 className="font-sans text-2xl font-semibold text-white drop-shadow-xs">
                        {s.name}
                      </h3>

                      {matched.length > 0 && (
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {matched.map((p) => (
                            <li key={p.slug}>
                              <Link
                                href={`/products/${p.slug}`}
                                className="inline-block rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-forest-deep focus-visible:outline-2 focus-visible:outline-white"
                              >
                                {p.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}

                      <Link
                        href={`/applications#${s.slug}`}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-200 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-white"
                      >
                        Explore {s.name} <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

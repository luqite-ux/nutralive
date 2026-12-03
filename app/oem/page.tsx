import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { Button } from '@/components/ui/button'
import { CUSTOMER_GALLERIES } from '@/lib/customer-galleries'
import { CONTAINER, IMG } from '@/lib/site'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nutraliveingredients.com').replace(/\/$/, '')

export const metadata: Metadata = {
  title: 'OEM — Granulation, Premix, Tablets & Hard Capsules',
  description:
    'NutraLive OEM granulation, premix blending, herbal extract tableting and hard capsule filling for supplement, food and cosmetic brands.',
  alternates: { canonical: `${SITE_URL}/oem` },
}

const OEM_CAPABILITIES = [
  {
    title: 'Granulation',
    subtitle: 'Instantized granules',
    text: 'Instantized granules for improved flow and dispersion in powders and stick packs.',
    image: IMG.oemGranulation,
    alt: 'Instantized botanical and amino acid granules for OEM granulation',
    details: [
      'Instantized amino acid and botanical granules',
      'Improved flowability and dispersion',
      'Suitable for powders and stick packs',
    ],
  },
  {
    title: 'Premix Blending',
    subtitle: 'Homogeneous powder blends',
    text: 'Homogeneous multi-ingredient premixes blended to your formula and dosage target.',
    image: IMG.oemPremix,
    alt: 'Homogeneous multi-ingredient nutraceutical premix powder blend',
    details: [
      'Multi-ingredient custom powder premixes',
      'Built to your formula and dosage target',
      'Packed in 25kg/drum or customized formats',
    ],
  },
  {
    title: 'Herbal Extract Tableting',
    subtitle: 'Compressed tablets',
    text: 'Compressed herbal extract tablets produced to your size, weight and active specification.',
    image: IMG.oemTableting,
    alt: 'Compressed herbal extract tablets for OEM supplement manufacturing',
    details: [
      'Round and oval botanical extract tablets',
      'Tailored tablet weight, shape and active specification',
      'OEM / private-label bulk or finished supply',
    ],
  },
  {
    title: 'Hard Capsule Filling',
    subtitle: 'Two-piece hard capsules',
    text: 'Two-piece hard capsule filling for herbal extract powders, premix blends and granules.',
    image: IMG.oemCapsules,
    alt: 'Two-piece vegetarian and gelatin hard capsules filled with herbal extract powders',
    details: [
      'Two-piece hard vegetable and gelatin capsules',
      'Compatible with powders, premixes and granules',
      'OEM / private-label commercial batches',
    ],
  },
] as const

export default function OemPage() {
  return (
    <>
      <PageHero
        eyebrow="OEM"
        title="From ingredient to finished dosage form"
        description="Granulation, premix blending, herbal extract tableting and hard capsule filling for global supplement, food, cosmetic and pharmaceutical manufacturers."
        crumbs={[{ label: 'OEM' }]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className={CONTAINER}>
          <ul className="grid gap-7 md:grid-cols-2">
            {OEM_CAPABILITIES.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={(i % 2) * 80} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-sage bg-cream">
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-sage">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf-dark">{item.subtitle}</p>
                      <h2 className="mt-1.5 text-2xl font-semibold">{item.title}</h2>
                      <p className="mt-2 text-muted-foreground">{item.text}</p>
                      <ul className="mt-4 space-y-2 text-sm text-forest-deep">
                        {item.details.map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-leaf" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-sage bg-cream py-14 lg:py-20">
        <div className={CONTAINER}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Finished Dosage Forms"
              title="Tablets & Hard Capsules Gallery"
              description="Representative tablet and capsule formats manufactured to customer specifications for dietary supplement and functional nutrition brands."
            />
            <Button asChild size="lg" className="bg-forest hover:bg-forest-deep">
              <Link href="/contact#rfq">
                Discuss your OEM project <ArrowRight />
              </Link>
            </Button>
          </div>

          {CUSTOMER_GALLERIES.packaging.length > 0 && (
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CUSTOMER_GALLERIES.packaging.map((photo) => (
                <li key={photo.id} className="overflow-hidden rounded-2xl border border-sage bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}

import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { SectionHeading } from '@/components/site/section-heading'
import { GlobalPartnerSectors } from '@/components/home/global-partner-sectors'
import { CUSTOMER_GALLERIES } from '@/lib/customer-galleries'
import { COMPANY, CONTAINER, IMG } from '@/lib/site'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nutraliveingredients.com').replace(/\/$/, '')

export const metadata: Metadata = {
  title: 'About NutraLive — Nutralive Co.,Ltd',
  description:
    'Nutralive Co.,Ltd supplies herbal extracts, organic powders, amino acids, functional ingredients and OEM services to global manufacturers.',
  alternates: { canonical: `${SITE_URL}/about` },
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={`${COMPANY.legalName}: ${COMPANY.tagline}`}
        crumbs={[{ label: 'About' }]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className={`${CONTAINER} grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]`}>
          <div className="space-y-5 text-base leading-relaxed text-foreground/90 sm:text-lg">
            <p>
              Nutralive Co.,Ltd has been developing to an important manufacturer and supplier of nutrition, cosmetic
              and pharmaceutical industries. We supply to the end-use manufacturers, contract manufacturers,
              wholesalers and distributors all over the world.
            </p>
            <p>
              We focus on Skin Care, Joint Health, Cardiovascular Health, Sports Nutrition, Vision Protection and
              Cognition Improvement products. We specialize in the research, production and global supply of herbal
              extracts, organic herbal powders, amino acids and other functional ingredients.
            </p>
            <p>
              Beyond standardized raw materials, we offer custom processing — granulation, premix blending, herbal
              extract tableting and hard capsule filling — for food, dietary supplement, cosmetic and pharmaceutical
              industries.
            </p>
            <p>
              Our extensive product range and in-depth market knowledge enable us to offer flexible purchasing
              solutions. We have a global product management system in place which provides us the opportunity to offer
              our customers market knowledge and forward contracts on a global basis. We approach challenges and
              processes boldly, with an innovative, compelling vision. We consult with customers and principals to
              develop new ways to create value for our partners. Our people are experts in their field, with extensive
              local market knowledge, supported by an international structure. We implement changes rapidly and
              continuously look for ways to refresh every aspect of nutritional and functional ingredient distribution.
            </p>
          </div>
          <figure className="overflow-hidden rounded-3xl border border-sage bg-cream">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMG.aboutStudio}
              alt="Botanical extracts, herbal powders and functional ingredients supplied by Nutralive Co.,Ltd"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
        </div>
      </section>

      <section className="border-y border-sage bg-cream py-14 lg:py-20">
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="Production Facilities"
            title="Extraction workshop & cleanroom manufacturing"
            description="Stainless-steel extraction tanks, spray-drying and cleanroom blending lines supporting standardized commercial lots."
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CUSTOMER_GALLERIES.factory.map((photo) => (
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

          <div className="mt-16">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-leaf-dark">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-leaf" />
                Warehousing &amp; Export Logistics
              </p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Palletized bulk inventory and export-ready container loading for global supply.
              </p>
            </div>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[...CUSTOMER_GALLERIES.warehouse, ...CUSTOMER_GALLERIES.logistics].map((photo) => (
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
          </div>
        </div>
      </section>

      <GlobalPartnerSectors />
    </>
  )
}

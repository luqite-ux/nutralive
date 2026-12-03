import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { CertificateGallery } from '@/components/site/certificate-gallery'
import { CERT_BADGES } from '@/lib/certificates'
import { CUSTOMER_GALLERIES } from '@/lib/customer-galleries'
import { CONTAINER } from '@/lib/site'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nutraliveingredients.com').replace(/\/$/, '')

export const metadata: Metadata = {
  title: 'Safety & Quality Control — Certifications & Compliance',
  description:
    'Nutralive quality management aligned with ISO 9001, ISO 22000, HACCP, USDA Organic, Halal and FDA registration, with full regulatory documentation.',
  alternates: { canonical: `${SITE_URL}/quality` },
}

const QMS_POINTS = [
  'Standard Operating Procedures (SOPs across all departments)',
  'Controlled documentation and batch record review',
  'Ongoing internal audits and continuous improvement initiatives',
  'Quality is built into our processes—not inspected in after the fact.',
] as const

const REGULATORY_FEATURES: [string, string][] = [
  ['Allergen Statement', 'GRAS Statement'],
  ['Specification Sheet', 'HACCP Program'],
  ['BSE/TSE Statement (Animal Free Statement)', 'Halal Certificate'],
  ['Certificate of Analysis', 'ISO Certification'],
  ['Irradiation Statement', 'Organic Certification'],
  ['Regulatory Compliance Statement', 'Lot Code Information/Breakdown'],
  ['Certificate of Origin with Tariff Number', 'Material Safety Data Sheet'],
  ['Flow Chart (product processing)', 'Vegan Statement'],
  ['Food Grade Certificate', 'Nutritional Information'],
  ['GMO Statement', 'Third Party Test Report'],
]

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality"
        title="Safety & Quality Control"
        description="Safety and quality are foundational to how Nutralive operates and partners with global brands—backed by ISO 9001, ISO 22000, HACCP, USDA Organic, Halal and FDA registration."
        crumbs={[{ label: 'Quality' }]}
      />

      {/* Certification Icon Strip */}
      <section aria-label="Certifications overview" className="border-b border-sage bg-white py-8">
        <div className={CONTAINER}>
          <ul className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 lg:gap-12">
            {CERT_BADGES.map((badge) => (
              <li key={badge.id} className="flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={badge.image}
                  alt={badge.label}
                  loading="lazy"
                  className="h-14 w-auto object-contain sm:h-16"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Comprehensive Quality Management Systems */}
      <section className="bg-cream py-14 lg:py-20">
        <div className={CONTAINER}>
          <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <SectionHeading
                eyebrow="Quality Management"
                title="Comprehensive Quality Management Systems"
                description="Nutralive operates under robust quality management systems aligned with current ISO 9001, ISO 22000 and HACCP. These systems guide every process within our facility and ensure consistency, traceability, and accountability."
              />
              <h3 className="mt-8 font-sans text-base font-semibold text-forest-deep">Key components include:</h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
                {QMS_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-leaf-dark" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="mt-8 bg-forest hover:bg-forest-deep">
                <Link href="/contact#rfq">
                  Request a Quote <ArrowRight />
                </Link>
              </Button>
            </Reveal>

            {/* Regulatory Features Table */}
            <Reveal delay={100}>
              <div className="overflow-hidden rounded-3xl border border-sage bg-white shadow-sm">
                <div className="bg-forest px-6 py-5 text-white">
                  <h2 className="font-display text-2xl font-semibold text-white">Regulatory Features</h2>
                  <p className="mt-1 text-xs italic text-white/85">
                    Note: Not all of the items below apply to all ingredients.
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <caption className="sr-only">Regulatory compliance documentation available on request</caption>
                    <tbody>
                      {REGULATORY_FEATURES.map(([left, right]) => (
                        <tr key={left} className="border-b border-sage last:border-0">
                          <td className="w-1/2 px-5 py-3 font-medium text-forest-deep">{left}</td>
                          <td className="w-1/2 border-l border-sage px-5 py-3 font-medium text-forest-deep">{right}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Certificates Scrolling Module */}
      <section className="bg-white py-14 lg:py-20">
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="Certificates"
            title="Certifications & FDA Registration"
            description="Browse our ISO 9001, ISO 22000, HACCP, Halal, USDA NOP Organic and FDA facility registration documents. Click any certificate to inspect."
          />
          <div className="mt-8">
            <CertificateGallery />
          </div>
        </div>
      </section>

      {/* QC Laboratory Gallery */}
      <section className="border-t border-sage bg-cream py-14 lg:py-20">
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="Testing & Inspection"
            title="Quality Control Laboratory"
            description="Analytical testing, sample preparation and batch verification supporting consistent commercial supply."
          />
          {CUSTOMER_GALLERIES.lab.length > 0 && (
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CUSTOMER_GALLERIES.lab.map((photo) => (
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

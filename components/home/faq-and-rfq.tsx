import { CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { COMPANY, CONTAINER } from '@/lib/site'
import { RfqForm } from '@/components/site/rfq-form'
import { Reveal } from '@/components/site/reveal'

const QUALITY_STATEMENTS = [
  'ISO 9001, ISO 22000, HACCP, Halal, USDA NOP Organic & U.S. FDA registered quality systems.',
  'Standard Operating Procedures (SOPs) with controlled documentation and full batch record traceability.',
  'Certificate of Analysis (COA), Specification Sheet, MSDS & Flow Chart supplied per lot.',
  'Allergen, Non-GMO, BSE/TSE, Vegan, Irradiation & Third-Party Test statements available on request.',
] as const

export function FaqAndRfq() {
  return (
    <section id="faq-and-rfq" className="bg-white py-16 lg:py-22">
      <div className={CONTAINER}>
        <div id="rfq" className="grid gap-8 lg:grid-cols-2 lg:items-stretch">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-sage bg-cream/60 p-7 lg:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf-dark">Contact &amp; RFQ</p>
              <h2 className="mt-2 text-3xl font-semibold leading-tight text-forest-deep">Request a quote or sample</h2>

              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-forest" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-forest-deep">Headquarters</span>{' '}
                    {COMPANY.address}
                  </span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 size-5 shrink-0 text-forest" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-forest-deep">Phone</span>{' '}
                    {COMPANY.phones.map((p, i) => (
                      <span key={p.href}>
                        {i > 0 && <span aria-hidden="true"> / </span>}
                        <a href={p.href} className="hover:underline">
                          {p.label}
                        </a>
                      </span>
                    ))}
                  </span>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 size-5 shrink-0 text-forest" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-forest-deep">Email</span>{' '}
                    <a href={`mailto:${COMPANY.email}`} className="hover:underline">
                      {COMPANY.email}
                    </a>
                  </span>
                </li>
              </ul>

              <div className="mt-7 rounded-2xl border border-sage bg-white p-5">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-forest-deep">
                  <ShieldCheck className="size-4 text-forest" aria-hidden="true" />
                  Quality System &amp; Compliance Statements
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Quality is built into our processes—not inspected in after the fact. Every commercial lot follows controlled documentation and international food-safety protocols.
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {QUALITY_STATEMENTS.map((stmt) => (
                    <li key={stmt} className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground/90">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-leaf-dark" aria-hidden="true" />
                      <span>{stmt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="h-full">
            <div className="h-full rounded-3xl border border-sage bg-white p-7 shadow-[0_24px_60px_-34px_rgba(22,54,26,0.4)] lg:p-9">
              <h3 className="text-2xl font-semibold text-forest-deep">Send your inquiry</h3>
              <p className="mt-1 mb-6 text-sm text-muted-foreground">We reply to every commercial inquiry by email.</p>
              <RfqForm idPrefix="home-rfq" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

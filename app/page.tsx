import { HeroBanner } from '@/components/home/hero-banner'
import { CategoryMatrix } from '@/components/home/category-matrix'
import { CertificationsShowcase } from '@/components/home/certifications-showcase'
import { FeaturedProducts } from '@/components/home/featured-products'
import { CustomProcessingShowcase } from '@/components/home/custom-processing-showcase'
import { HealthApplications } from '@/components/home/health-applications'
import { FacilityQcEvidence } from '@/components/home/facility-qc-evidence'
import { GlobalPartnerSectors } from '@/components/home/global-partner-sectors'
import { FaqAndRfq } from '@/components/home/faq-and-rfq'
import { getSiteContent } from '@/lib/site-content/site-content'

export default async function HomePage() {
  let contentVersion: string | undefined
  try {
    const snapshot = await getSiteContent('en')
    if (snapshot?.version) contentVersion = snapshot.version
  } catch {
    // Static fallback when site-content adapter is not yet published or configured
  }

  return (
    <div {...(contentVersion ? { 'data-hq-content-version': contentVersion } : {})}>
      <HeroBanner />
      <CategoryMatrix />
      <CertificationsShowcase />
      <FeaturedProducts />
      <CustomProcessingShowcase />
      <HealthApplications />
      <FacilityQcEvidence />
      <GlobalPartnerSectors />
      <FaqAndRfq />
    </div>
  )
}

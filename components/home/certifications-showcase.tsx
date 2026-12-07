import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CONTAINER } from '@/lib/site'
import { CertificateGallery } from '@/components/site/certificate-gallery'
import { Reveal } from '@/components/site/reveal'

export function CertificationsShowcase() {
  return (
    <section id="certifications-showcase" className="bg-white py-16 lg:py-22">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-forest-deep sm:text-4xl">
              Quality System
            </h2>
            <Button asChild variant="outline" className="border-forest text-forest self-start md:self-auto">
              <Link href="/quality">
                View Quality System <ArrowRight />
              </Link>
            </Button>
          </div>
        </Reveal>
        <div className="mt-10">
          <CertificateGallery />
        </div>
      </div>
    </section>
  )
}

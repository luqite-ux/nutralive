'use client'

import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { CERTIFICATES, type Certificate } from '@/lib/certificates'

export function CertificateGallery({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState<Certificate | null>(null)
  const scrollerRef = useRef<HTMLDivElement | null>(null)

  function scrollByDir(dir: -1 | 1) {
    const el = scrollerRef.current
    if (!el) return
    const step = Math.max(260, Math.round(el.clientWidth * 0.72))
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  return (
    <>
      <div className="relative">
        <div className="mb-4 flex items-center justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Scroll certificates left"
            onClick={() => scrollByDir(-1)}
            className="size-9 rounded-full border-sage bg-white text-forest hover:bg-cream"
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Scroll certificates right"
            onClick={() => scrollByDir(1)}
            className="size-9 rounded-full border-sage bg-white text-forest hover:bg-cream"
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>

        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 scroll-smooth"
        >
          {CERTIFICATES.map((c) => (
            <div
              key={c.id}
              className={
                compact
                  ? 'w-[220px] shrink-0 snap-start sm:w-[240px]'
                  : 'w-[250px] shrink-0 snap-start sm:w-[270px] lg:w-[285px]'
              }
            >
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-sage bg-white transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(22,54,26,0.3)]">
                <button
                  type="button"
                  onClick={() => setActive(c)}
                  aria-label={`Zoom ${c.name} certificate`}
                  className="group relative block aspect-[3/4] w-full overflow-hidden bg-cream p-3 focus-visible:outline-2 focus-visible:outline-leaf"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.image}
                    alt={`${c.name} certificate for Nutralive Co.,Ltd`}
                    loading="lazy"
                    className="size-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-forest shadow">
                    <ZoomIn className="size-3.5" aria-hidden="true" /> Zoom
                  </span>
                </button>
                <div className="border-t border-sage px-4 py-3 text-center">
                  <h3 className="font-sans text-sm font-semibold text-forest-deep">{c.name}</h3>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-h-[92vh] max-w-4xl overflow-auto bg-white p-4 sm:p-6">
          <DialogTitle className="font-sans text-lg text-forest-deep">{active?.name}</DialogTitle>
          <DialogDescription>{active?.short}</DialogDescription>
          {active?.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={active.image}
              alt={`${active.name} original certificate`}
              className="mx-auto h-auto max-h-[75vh] w-auto max-w-full rounded-md border border-sage object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

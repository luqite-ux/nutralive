import Link from 'next/link'
import { getCategories } from '@/lib/catalog'
import { CONTAINER } from '@/lib/site'
import { Reveal } from '@/components/site/reveal'

const CONCEPT_IMAGES: Record<string, string> = {
  'herbal-extracts':
    'https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/categories-v4/herbal-plants-ca125b1f.jpg',
  'amino-acids':
    'https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/categories-v4/amino-pets-447e0fd3.jpg',
  'functional-ingredients':
    'https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/categories-v4/functional-health-e4dc18a3.jpg',
  'organic-ingredients':
    'https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/categories-v4/organic-fruits-32bcce87.jpg',
}

export async function CategoryMatrix() {
  const categories = await getCategories('en')

  return (
    <section id="category-matrix" className="bg-cream py-16 lg:py-22">
      <div className={CONTAINER}>
        <Reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-forest-deep sm:text-4xl">
            Our Products
          </h2>
        </Reveal>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => {
            const img = CONCEPT_IMAGES[c.slug] || c.image || CONCEPT_IMAGES['herbal-extracts']
            return (
              <li key={c.slug}>
                <Reveal delay={i * 70} className="h-full">
                  <Link
                    href={`/products?category=${c.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sage bg-white transition-all hover:-translate-y-1 hover:border-leaf/60 hover:shadow-[0_18px_40px_-20px_rgba(22,54,26,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-cream">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img}
                        alt={c.name}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="flex items-center justify-center px-4 py-4 text-center">
                      <h3 className="font-sans text-lg font-semibold text-forest-deep group-hover:text-forest">
                        {c.name}
                      </h3>
                    </div>
                  </Link>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

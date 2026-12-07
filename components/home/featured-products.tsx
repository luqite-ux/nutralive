import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getProducts } from '@/lib/catalog'
import { CONTAINER } from '@/lib/site'
import { ProductCard } from '@/components/site/product-card'
import { Reveal } from '@/components/site/reveal'

const FEATURED_SLUGS = [
  'sodium-hyaluronate',
  'd-alpha-tocopherol-1300iu',
  'eaa-essential-amino-acids',
  'creatine-monohydrate',
  'glycine',
  'organic-inulin',
  'bilberry-extract',
  'kava-extract',
  'rhodiola-extract',
  'resveratrol',
] as const

export async function FeaturedProducts() {
  const allProducts = await getProducts('en')
  const bySlug = new Map(allProducts.map((p) => [p.slug, p]))
  const ordered = FEATURED_SLUGS.map((s) => bySlug.get(s)).filter((p): p is NonNullable<typeof p> => Boolean(p))
  const products = ordered.length >= 10 ? ordered : allProducts.slice(0, 10)

  return (
    <section id="featured-products" className="bg-cream py-16 lg:py-22">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-forest-deep sm:text-4xl">
              Featured Ingredients
            </h2>
            <Button asChild variant="outline" className="border-forest text-forest self-start md:self-auto">
              <Link href="/products">
                View all {allProducts.length} products <ArrowRight />
              </Link>
            </Button>
          </div>
        </Reveal>
        <ul className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          {products.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={(i % 5) * 50} className="h-full">
                <ProductCard product={p} compact />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

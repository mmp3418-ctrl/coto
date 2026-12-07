import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HeroSection } from '@/components/HeroSection'
import { PromoShowcase } from '@/components/PromoShowcase'
import { QualityHighlights } from '@/components/QualityHighlights'
import { ProductCard } from '@/components/ProductCard'
import { ProductDetailModal } from '@/components/ProductDetailModal'
import { EmptyCatalog } from '@/components/EmptyCatalog'
import { useProducts } from '@/hooks/useProducts'
import { useLanguage } from '@/i18n/LanguageContext'
import type { Product } from '@/types'

export function HomePage() {
  const { t } = useLanguage()
  const { products, loading } = useProducts()
  const [selected, setSelected] = useState<Product | null>(null)

  const featured = products.filter((p) => p.is_featured).slice(0, 8)
  const display = featured.length > 0 ? featured : products.slice(0, 8)

  return (
    <>
      <HeroSection />
      <PromoShowcase />

      <section className="overflow-x-hidden py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
            <div>
              <h2 className="font-display text-2xl font-semibold sm:text-3xl lg:text-4xl">
                <span className="gold-text">{t.featured.title}</span>
              </h2>
              <p className="mt-2 text-sm text-[var(--text-muted)] sm:text-base">
                {t.featured.subtitle}
              </p>
            </div>
            <Link
              to="/products"
              className="focus-ring text-sm font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
            >
              {t.featured.viewAll}
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="min-h-[320px] animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]"
                />
              ))}
            </div>
          ) : display.length === 0 ? (
            <EmptyCatalog />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
              {display.map((product) => (
                <ProductCard key={product.id} product={product} onOpen={setSelected} />
              ))}
            </div>
          )}
        </div>
      </section>

      <QualityHighlights />
      <ProductDetailModal product={selected} onClose={() => setSelected(null)} />
    </>
  )
}

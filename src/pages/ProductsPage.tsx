import { useMemo, useState } from 'react'
import { ProductCard } from '@/components/ProductCard'
import { ProductDetailModal } from '@/components/ProductDetailModal'
import { EmptyCatalog } from '@/components/EmptyCatalog'
import { useProducts } from '@/hooks/useProducts'
import { useLanguage } from '@/i18n/LanguageContext'
import { productCategory, productName } from '@/lib/productHelpers'
import type { Product } from '@/types'

export function ProductsPage() {
  const { lang, t } = useLanguage()
  const { products, loading, error } = useProducts()
  const [selected, setSelected] = useState<Product | null>(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  const categories = useMemo(() => {
    const set = new Set<string>()
    products.forEach((p) => {
      const c = productCategory(p, lang)
      if (c) set.add(c)
    })
    return Array.from(set).sort((a, b) => a.localeCompare(b, lang === 'ar' ? 'ar' : 'en'))
  }, [products, lang])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return products.filter((p) => {
      const cat = productCategory(p, lang)
      if (category !== 'all' && cat !== category) return false
      if (!q) return true
      const name = productName(p, lang).toLowerCase()
      const nameOther = productName(p, lang === 'ar' ? 'en' : 'ar').toLowerCase()
      return name.includes(q) || nameOther.includes(q) || cat.toLowerCase().includes(q)
    })
  }, [products, search, category, lang])

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8 max-w-2xl">
        <h1 className="font-display text-4xl font-semibold">
          <span className="gold-text">{t.products.title}</span>
        </h1>
        <p className="mt-2 text-[var(--text-muted)]">{t.products.subtitle}</p>
      </header>

      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">{t.products.search}</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.products.search}
            className="focus-ring w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm outline-none placeholder:text-[var(--text-muted)]"
          />
        </label>
        <label>
          <span className="sr-only">{t.products.allCategories}</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="focus-ring w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm sm:min-w-[200px]"
          >
            <option value="all">{t.products.allCategories}</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="min-h-[320px] animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]"
            />
          ))}
        </div>
      ) : error ? (
        <p className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-10 text-center text-[var(--danger)] sm:px-6">
          {t.products.error}
        </p>
      ) : products.length === 0 ? (
        <EmptyCatalog />
      ) : filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-[var(--border)] px-4 py-16 text-center text-[var(--text-muted)] sm:px-6">
          {t.products.noResults}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} onOpen={setSelected} />
          ))}
        </div>
      )}

      <ProductDetailModal product={selected} onClose={() => setSelected(null)} />
    </div>
  )
}

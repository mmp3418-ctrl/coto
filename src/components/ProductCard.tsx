import { useState, type MouseEvent } from 'react'
import type { Product } from '@/types'
import { useLanguage } from '@/i18n/LanguageContext'
import { formatLyd } from '@/lib/money'
import {
  normalizeStock,
  productCategory,
  productImage,
  productName,
  productUnit,
} from '@/lib/productHelpers'
import { useCartStore } from '@/store/cartStore'

interface ProductCardProps {
  product: Product
  onOpen: (product: Product) => void
}

function ImageFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#19191D] to-[#0B0B0C]">
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="text-[var(--accent)] opacity-70"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="9" cy="10" r="2" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M3 16l5-4 4 3 3-2 6 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

export function ProductCard({ product, onOpen }: ProductCardProps) {
  const { lang, t } = useLanguage()
  const addItem = useCartStore((s) => s.addItem)
  const [imgFailed, setImgFailed] = useState(false)
  const [added, setAdded] = useState(false)

  const name = productName(product, lang)
  const category = productCategory(product, lang)
  const unit = productUnit(product, lang)
  const image = productImage(product)
  const stock = normalizeStock(product)
  const out = stock === 'out_of_stock'

  const stockLabel =
    stock === 'out_of_stock'
      ? t.products.outOfStock
      : stock === 'low_stock'
        ? t.products.lowStock
        : t.products.inStock

  const handleAdd = (e: MouseEvent) => {
    e.stopPropagation()
    if (out) return
    addItem(product, 1)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onOpen(product)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen(product)
        }
      }}
      className="group luxury-frame focus-ring flex h-full min-h-0 cursor-pointer flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1.5"
    >
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[var(--bg-muted)]">
        {image && !imgFailed ? (
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.05]"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <ImageFallback />
        )}
        <span
          className={`absolute start-3 top-3 rounded-full border border-[rgba(212,175,55,0.25)] px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm ${
            out
              ? 'bg-[rgba(180,35,24,0.9)] text-white'
              : stock === 'low_stock'
                ? 'bg-[rgba(158,123,30,0.92)] text-[#FAF8F5]'
                : 'bg-[rgba(11,11,12,0.72)] text-[var(--accent-soft)]'
          }`}
        >
          {stockLabel}
        </span>
        <span className="corner-accent corner-accent-tl opacity-70" aria-hidden="true" />
      </div>

      <div className="relative z-[1] flex min-h-[148px] flex-1 flex-col gap-2.5 p-4 sm:min-h-[160px] sm:gap-3 sm:p-5">
        {category ? (
          <p className="line-clamp-1 text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            {category}
          </p>
        ) : (
          <span className="h-[14px]" aria-hidden="true" />
        )}
        <h3 className="line-clamp-2 min-h-[2.75rem] text-base font-semibold leading-snug">
          {name}
        </h3>
        <div className="mt-auto flex items-end justify-between gap-3 pt-1">
          <div className="min-w-0">
            <p className="text-lg font-bold tabular-nums text-[var(--accent-soft)]">
              {formatLyd(product.price, lang)}
            </p>
            {unit && (
              <p className="line-clamp-1 text-xs text-[var(--text-muted)]">
                {t.products.unit}: {unit}
              </p>
            )}
          </div>
          <button
            type="button"
            disabled={out}
            onClick={handleAdd}
            className="focus-ring shrink-0 rounded-xl border border-[rgba(212,175,55,0.4)] bg-gradient-to-r from-[#9E7B1E] via-[#D4AF37] to-[#F3D06B] px-3 py-2 text-xs font-bold text-[#0B0B0C] transition enabled:hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {added ? '✓' : t.products.addToCart}
          </button>
        </div>
      </div>
    </article>
  )
}

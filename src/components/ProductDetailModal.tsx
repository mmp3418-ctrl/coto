import { useEffect, useState } from 'react'
import type { Product } from '@/types'
import { useLanguage } from '@/i18n/LanguageContext'
import { formatLyd } from '@/lib/money'
import {
  normalizeStock,
  productCategory,
  productDescription,
  productImage,
  productName,
  productUnit,
} from '@/lib/productHelpers'
import { useCartStore } from '@/store/cartStore'

interface ProductDetailModalProps {
  product: Product | null
  onClose: () => void
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const { lang, t } = useLanguage()
  const addItem = useCartStore((s) => s.addItem)
  const [qty, setQty] = useState(1)
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    setQty(1)
    setImgFailed(false)
  }, [product?.id])

  useEffect(() => {
    if (!product) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [product, onClose])

  if (!product) return null

  const name = productName(product, lang)
  const desc = productDescription(product, lang)
  const category = productCategory(product, lang)
  const unit = productUnit(product, lang)
  const image = productImage(product)
  const stock = normalizeStock(product)
  const out = stock === 'out_of_stock'

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-[rgba(11,11,12,0.72)] p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={name}
      onClick={onClose}
    >
      <div
        className="luxury-frame relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-[var(--bg-card)] sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="focus-ring absolute end-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)]"
          aria-label={t.common.close}
        >
          ×
        </button>

        <div className="grid sm:grid-cols-2">
          <div className="aspect-square bg-[var(--bg-muted)] sm:aspect-auto sm:min-h-[320px]">
            {image && !imgFailed ? (
              <img
                src={image}
                alt={name}
                className="h-full w-full object-cover"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div className="flex h-full min-h-[240px] items-center justify-center text-[var(--accent)] opacity-60">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
            )}
          </div>

          <div className="relative z-[1] flex flex-col gap-4 p-6 sm:p-8">
            {category && (
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--accent)]">{category}</p>
            )}
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">{name}</h2>
            {desc && <p className="text-sm leading-relaxed text-[var(--text-muted)]">{desc}</p>}

            <div className="flex flex-wrap items-end gap-4">
              <p className="text-2xl font-bold tabular-nums text-[var(--accent-soft)]">
                {formatLyd(product.price, lang)}
              </p>
              {unit && (
                <p className="text-sm text-[var(--text-muted)]">
                  {t.products.unit}: {unit}
                </p>
              )}
            </div>

            <p className="text-sm text-[var(--text-muted)]">
              {stock === 'out_of_stock'
                ? t.products.outOfStock
                : stock === 'low_stock'
                  ? t.products.lowStock
                  : t.products.inStock}
            </p>

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center rounded-xl border border-[var(--border)]">
                <button
                  type="button"
                  className="focus-ring h-11 w-11 rounded-s-xl text-lg"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="-"
                >
                  −
                </button>
                <span className="min-w-10 text-center tabular-nums font-semibold">{qty}</span>
                <button
                  type="button"
                  className="focus-ring h-11 w-11 rounded-e-xl text-lg"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="+"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                disabled={out}
                onClick={() => {
                  addItem(product, qty)
                  onClose()
                }}
                className="focus-ring flex-1 rounded-xl bg-gradient-to-r from-[#9E7B1E] via-[#D4AF37] to-[#F3D06B] px-5 py-3 text-sm font-bold text-[#0B0B0C] disabled:opacity-40"
              >
                {t.products.addToCart}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

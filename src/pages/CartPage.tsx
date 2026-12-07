import { useCallback, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCartStore } from '@/store/cartStore'
import { useLanguage } from '@/i18n/LanguageContext'
import { useContactSettings } from '@/hooks/useContactSettings'
import { formatLyd, lineTotalMinor, fromMinor } from '@/lib/money'
import { productImage, productName, productUnit } from '@/lib/productHelpers'
import { WhatsAppCheckoutModal } from '@/components/WhatsAppCheckoutModal'

export function CartPage() {
  const { lang, t } = useLanguage()
  const rawItems = useCartStore((s) => s.items)
  const setQuantity = useCartStore((s) => s.setQuantity)
  const removeItem = useCartStore((s) => s.removeItem)
  const { settings } = useContactSettings()
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const closeCheckout = useCallback(() => setCheckoutOpen(false), [])

  const items = useMemo(
    () => rawItems.filter((i) => Boolean(i?.product?.id)),
    [rawItems],
  )

  const subtotal = useMemo(() => {
    const minor = items.reduce((sum, i) => {
      try {
        return sum + lineTotalMinor(i.product.price, i.quantity)
      } catch {
        return sum
      }
    }, 0)
    return fromMinor(minor)
  }, [items])

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[rgba(212,175,55,0.4)] text-[var(--accent)]">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 6h15l-1.5 9h-12L6 6Zm0 0L5 3H2m6 16a1 1 0 1 0 0.01 0M18 19a1 1 0 1 0 0.01 0"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 className="font-display text-3xl font-semibold">
          <span className="gold-text">{t.cart.title}</span>
        </h1>
        <p className="mt-3 text-lg text-[var(--text)]">{t.cart.empty}</p>
        <p className="mt-1 text-sm text-[var(--text-muted)]">{t.cart.emptyHint}</p>
        <Link
          to="/products"
          className="focus-ring mt-8 inline-flex rounded-xl bg-gradient-to-r from-[#9E7B1E] via-[#D4AF37] to-[#F3D06B] px-6 py-3 text-sm font-bold text-[#0B0B0C]"
        >
          {t.cart.browse}
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="font-display text-4xl font-semibold">
          <span className="gold-text">{t.cart.title}</span>
        </h1>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <ul className="space-y-4">
          {items.map(({ product, quantity }) => {
            const name = productName(product, lang)
            const unit = productUnit(product, lang)
            const image = productImage(product)
            const line = fromMinor(lineTotalMinor(product.price, quantity))

            return (
              <li
                key={product.id}
                className="luxury-card flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center"
              >
                <div className="relative z-[1] h-24 w-full shrink-0 overflow-hidden rounded-xl bg-[var(--bg-muted)] sm:h-24 sm:w-24">
                  {image ? (
                    <img src={image} alt={name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[var(--accent)] opacity-50">
                      ◆
                    </div>
                  )}
                </div>

                <div className="relative z-[1] flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="font-semibold">{name}</h2>
                    <p className="mt-1 text-sm tabular-nums text-[var(--accent-soft)]">
                      {formatLyd(product.price, lang)}
                      {unit ? ` / ${unit}` : ''}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center rounded-xl border border-[var(--border)]">
                      <button
                        type="button"
                        className="focus-ring h-10 w-10"
                        onClick={() => setQuantity(product.id, quantity - 1)}
                        aria-label="-"
                      >
                        −
                      </button>
                      <span className="min-w-8 text-center tabular-nums font-semibold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        className="focus-ring h-10 w-10"
                        onClick={() => setQuantity(product.id, quantity + 1)}
                        aria-label="+"
                      >
                        +
                      </button>
                    </div>
                    <p className="min-w-[6.5rem] text-sm font-bold tabular-nums">
                      {formatLyd(line, lang)}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      className="focus-ring text-xs font-medium text-[var(--danger)] underline-offset-2 hover:underline"
                    >
                      {t.cart.remove}
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        <aside className="luxury-card h-fit rounded-2xl p-6">
          <span className="corner-accent corner-accent-tl opacity-60" aria-hidden="true" />
          <div className="relative z-[1] space-y-5">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[var(--text-muted)]">{t.cart.subtotal}</span>
              <span className="text-xl font-bold tabular-nums text-[var(--accent-soft)]">
                {formatLyd(subtotal, lang)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCheckoutOpen(true)}
              className="focus-ring w-full rounded-xl bg-gradient-to-r from-[#9E7B1E] via-[#D4AF37] to-[#F3D06B] px-5 py-3.5 text-sm font-bold text-[#0B0B0C]"
            >
              {t.cart.checkout}
            </button>
            <Link
              to="/products"
              className="focus-ring block text-center text-sm font-medium text-[var(--accent)]"
            >
              {t.cart.continue}
            </Link>
          </div>
        </aside>
      </div>

      <WhatsAppCheckoutModal
        open={checkoutOpen}
        onClose={closeCheckout}
        settings={settings}
      />
    </div>
  )
}

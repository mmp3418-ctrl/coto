import { useEffect, useState, type FormEvent } from 'react'
import { useLanguage } from '@/i18n/LanguageContext'
import { useCartStore } from '@/store/cartStore'
import { formatLyd, lineTotalMinor, fromMinor } from '@/lib/money'
import { productName, productUnit } from '@/lib/productHelpers'
import { buildWhatsAppUrl, getOrderWhatsApp } from '@/lib/contact'
import type { ContactSettings } from '@/types'

interface WhatsAppCheckoutModalProps {
  open: boolean
  onClose: () => void
  settings: ContactSettings | null
}

interface FormState {
  name: string
  phone: string
  city: string
  address: string
  notes: string
}

const empty: FormState = { name: '', phone: '', city: '', address: '', notes: '' }

export function WhatsAppCheckoutModal({ open, onClose, settings }: WhatsAppCheckoutModalProps) {
  const { lang, t } = useLanguage()
  const items = useCartStore((s) => s.items)
  const clear = useCartStore((s) => s.clear)
  const subtotalMinor = useCartStore((s) =>
    s.items.reduce((sum, i) => {
      try {
        return sum + lineTotalMinor(i.product.price, i.quantity)
      } catch {
        return sum
      }
    }, 0),
  )
  const subtotal = fromMinor(subtotalMinor)
  const [form, setForm] = useState<FormState>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!open) return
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
  }, [open, onClose])

  if (!open) return null

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) next.name = t.checkout.required
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      next.phone = t.checkout.invalidPhone
    }
    if (!form.city.trim()) next.city = t.checkout.required
    if (!form.address.trim()) next.address = t.checkout.required
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const buildMessage = () => {
    const lines: string[] = []
    lines.push(lang === 'ar' ? '*طلب جديد من كوتونيكس*' : '*New Cottonix Order*')
    lines.push(lang === 'ar' ? '────────────' : '------------')
    lines.push(`${lang === 'ar' ? 'الاسم' : 'Name'}: ${form.name.trim()}`)
    lines.push(`${lang === 'ar' ? 'الهاتف' : 'Phone'}: ${form.phone.trim()}`)
    lines.push(`${lang === 'ar' ? 'المدينة' : 'City'}: ${form.city.trim()}`)
    lines.push(`${lang === 'ar' ? 'العنوان' : 'Address'}: ${form.address.trim()}`)
    if (form.notes.trim()) {
      lines.push(`${lang === 'ar' ? 'ملاحظات' : 'Notes'}: ${form.notes.trim()}`)
    }
    lines.push('')
    lines.push(lang === 'ar' ? '*المنتجات:*' : '*Items:*')
    items.forEach((item, idx) => {
      const name = productName(item.product, lang)
      const unit = productUnit(item.product, lang)
      const line = fromMinor(lineTotalMinor(item.product.price, item.quantity))
      lines.push(
        `${idx + 1}. ${name} × ${item.quantity}${unit ? ` (${unit})` : ''} — ${formatLyd(line, lang)}`,
      )
    })
    lines.push('')
    lines.push(
      `${lang === 'ar' ? '*المجموع الفرعي*' : '*Subtotal*'}: ${formatLyd(subtotal, lang)}`,
    )
    lines.push(lang === 'ar' ? 'شكراً لثقتكم بكوتونيكس ✨' : 'Thank you for choosing Cottonix ✨')
    return lines.join('\n')
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    const phone = getOrderWhatsApp(settings)
    if (!phone) {
      setErrors((prev) => ({ ...prev, phone: t.common.error }))
      return
    }
    setSubmitting(true)
    const url = buildWhatsAppUrl(phone, buildMessage())
    window.open(url, '_blank', 'noopener,noreferrer')
    clear()
    setForm(empty)
    setSubmitting(false)
    onClose()
  }

  const field = (
    key: keyof FormState,
    label: string,
    opts?: { textarea?: boolean; required?: boolean },
  ) => (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-[var(--text)]">
        {label}
        {opts?.required !== false && key !== 'notes' ? ' *' : ''}
      </span>
      {opts?.textarea ? (
        <textarea
          rows={3}
          value={form[key]}
          onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
          className="focus-ring w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm outline-none placeholder:text-[var(--text-muted)]"
        />
      ) : (
        <input
          type={key === 'phone' ? 'tel' : 'text'}
          value={form[key]}
          onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
          className="focus-ring w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm outline-none placeholder:text-[var(--text-muted)]"
          autoComplete={key === 'name' ? 'name' : key === 'phone' ? 'tel' : 'street-address'}
        />
      )}
      {errors[key] && <span className="text-xs text-[var(--danger)]">{errors[key]}</span>}
    </label>
  )

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-[rgba(11,11,12,0.72)] p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={t.checkout.title}
      onClick={onClose}
    >
      <div
        className="luxury-frame relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-[var(--bg-card)] sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative z-[1] space-y-5 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold">
                <span className="gold-text">{t.checkout.title}</span>
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{t.checkout.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)]"
              aria-label={t.common.close}
            >
              ×
            </button>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {field('name', t.checkout.name)}
            {field('phone', t.checkout.phone)}
            {field('city', t.checkout.city)}
            {field('address', t.checkout.address, { textarea: true })}
            {field('notes', t.checkout.notes, { textarea: true, required: false })}

            <p className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm">
              <span className="text-[var(--text-muted)]">{t.cart.subtotal}: </span>
              <span className="font-bold tabular-nums text-[var(--accent-soft)]">
                {formatLyd(subtotal, lang)}
              </span>
            </p>

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={onClose}
                className="focus-ring rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-medium"
              >
                {t.checkout.cancel}
              </button>
              <button
                type="submit"
                disabled={submitting || items.length === 0}
                className="focus-ring flex-1 rounded-xl bg-gradient-to-r from-[#9E7B1E] via-[#D4AF37] to-[#F3D06B] px-5 py-3 text-sm font-bold text-[#0B0B0C] disabled:opacity-50"
              >
                {t.checkout.submit}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

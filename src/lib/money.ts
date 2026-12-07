/** Exact minor-unit helpers for LYD display (2 decimal places). */

const SCALE = 100

export function toMinor(amount: number | string): number {
  const n = typeof amount === 'string' ? Number(amount) : amount
  if (!Number.isFinite(n)) return 0
  return Math.round(n * SCALE)
}

export function fromMinor(minor: number): number {
  return minor / SCALE
}

export function formatLyd(amount: number | string, locale: 'ar' | 'en' = 'ar'): string {
  const minor = toMinor(amount)
  const value = fromMinor(minor)
  const formatted = new Intl.NumberFormat(locale === 'ar' ? 'ar-LY' : 'en-LY', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
  return locale === 'ar' ? `${formatted} د.ل` : `LYD ${formatted}`
}

export function lineTotalMinor(unitPrice: number | string, qty: number): number {
  return toMinor(unitPrice) * Math.max(0, Math.floor(qty))
}

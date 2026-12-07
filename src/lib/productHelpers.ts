import type { Lang, Product, StockStatus } from '@/types'
import { resolveMediaUrl } from './supabase'

export function productName(product: Product | null | undefined, lang: Lang): string {
  if (!product) return ''
  const ar = product.name_ar?.trim() || ''
  const en = product.name_en?.trim() || ''
  return lang === 'ar' ? ar || en : en || ar
}

export function productDescription(product: Product | null | undefined, lang: Lang): string {
  if (!product) return ''
  if (lang === 'ar') return product.description_ar || product.description_en || ''
  return product.description_en || product.description_ar || ''
}

export function productCategory(product: Product | null | undefined, lang: Lang): string {
  if (!product) return ''
  if (lang === 'ar') {
    return product.category_ar || product.category || product.category_en || ''
  }
  return product.category_en || product.category || product.category_ar || ''
}

export function productUnit(product: Product | null | undefined, lang: Lang): string {
  if (!product) return ''
  if (lang === 'ar') return product.unit_ar || product.unit || product.unit_en || ''
  return product.unit_en || product.unit || product.unit_ar || ''
}

export function productImage(product: Product | null | undefined): string | null {
  if (!product) return null
  try {
    const first = product.image_url || product.images?.[0]
    return resolveMediaUrl(first)
  } catch {
    return null
  }
}

export function normalizeStock(
  productOrStatus?: Product | StockStatus | null,
  qty?: number | null,
): 'in_stock' | 'low_stock' | 'out_of_stock' {
  try {
    if (productOrStatus && typeof productOrStatus === 'object') {
      const p = productOrStatus
      if (typeof p.in_stock === 'boolean') {
        return p.in_stock ? 'in_stock' : 'out_of_stock'
      }
      return normalizeStock(p.stock_status, p.stock_qty ?? qty)
    }

    const raw = String(productOrStatus ?? '').toLowerCase()
    if (raw.includes('out') || raw === 'unavailable' || raw === 'غير متوفر') return 'out_of_stock'
    if (raw.includes('low') || raw === 'limited' || raw === 'كمية محدودة') return 'low_stock'
    if (typeof qty === 'number') {
      if (qty <= 0) return 'out_of_stock'
      if (qty <= 5) return 'low_stock'
    }
    if (raw.includes('in') || raw === 'available' || raw === 'متوفر' || !raw) return 'in_stock'
    return 'in_stock'
  } catch {
    return 'in_stock'
  }
}

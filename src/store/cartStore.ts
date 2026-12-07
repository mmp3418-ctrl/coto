import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { CartItem, Product } from '@/types'
import { lineTotalMinor, fromMinor } from '@/lib/money'
import { createSafeStorage } from '@/lib/safeStorage'

interface CartState {
  items: CartItem[]
  addItem: (product: Product, qty?: number) => void
  removeItem: (productId: string) => void
  setQuantity: (productId: string, quantity: number) => void
  clear: () => void
  itemCount: () => number
  subtotalMinor: () => number
  subtotal: () => number
}

function isValidProduct(product: unknown): product is Product {
  if (!product || typeof product !== 'object') return false
  const p = product as Product
  return Boolean(p.id) && (p.name_ar != null || p.name_en != null) && p.price != null
}

function sanitizeItems(items: unknown): CartItem[] {
  if (!Array.isArray(items)) return []
  return items
    .filter((item): item is CartItem => {
      if (!item || typeof item !== 'object') return false
      const row = item as CartItem
      return isValidProduct(row.product) && Number(row.quantity) > 0
    })
    .map((item) => ({
      product: item.product,
      quantity: Math.max(1, Math.floor(Number(item.quantity) || 1)),
    }))
}

const cartStorage = createSafeStorage()

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, qty = 1) => {
        if (!isValidProduct(product)) return
        const quantity = Math.max(1, Math.floor(qty) || 1)
        set((state) => {
          const existing = state.items.find((i) => i.product.id === product.id)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id
                  ? { ...i, quantity: i.quantity + quantity, product }
                  : i,
              ),
            }
          }
          return { items: [...state.items, { product, quantity }] }
        })
      },
      removeItem: (productId) => {
        set((state) => ({ items: state.items.filter((i) => i.product.id !== productId) }))
      },
      setQuantity: (productId, quantity) => {
        const q = Math.floor(Number(quantity))
        if (!Number.isFinite(q) || q <= 0) {
          get().removeItem(productId)
          return
        }
        set((state) => {
          const current = state.items.find((i) => i.product.id === productId)
          if (!current || current.quantity === q) return state
          return {
            items: state.items.map((i) =>
              i.product.id === productId ? { ...i, quantity: q } : i,
            ),
          }
        })
      },
      clear: () => set({ items: [] }),
      itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      subtotalMinor: () =>
        get().items.reduce((sum, i) => {
          try {
            return sum + lineTotalMinor(i.product.price, i.quantity)
          } catch {
            return sum
          }
        }, 0),
      subtotal: () => fromMinor(get().subtotalMinor()),
    }),
    {
      name: 'cottonix-cart',
      storage: createJSONStorage(() => cartStorage),
      partialize: (state) => ({ items: state.items }),
      merge: (persisted, current) => {
        const incoming = persisted as { items?: unknown } | null
        return {
          ...current,
          items: sanitizeItems(incoming?.items),
        }
      },
    },
  ),
)

import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Product } from '@/types'

interface UseProductsResult {
  products: Product[]
  loading: boolean
  error: string | null
  refresh: () => Promise<void>
}

export function useProducts(options?: { featuredOnly?: boolean }): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { data, error: qError } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })
      if (qError) throw qError

      let rows = (data ?? []) as Product[]
      rows = rows.filter((p) => p.is_active !== false)
      rows.sort((a, b) => {
        const ao = a.sort_order ?? Number.MAX_SAFE_INTEGER
        const bo = b.sort_order ?? Number.MAX_SAFE_INTEGER
        if (ao !== bo) return ao - bo
        return String(b.created_at ?? '').localeCompare(String(a.created_at ?? ''))
      })
      if (options?.featuredOnly) {
        rows = rows.filter((p) => Boolean(p.is_featured))
      }
      setProducts(rows)
    } catch (err) {
      console.error(err)
      setError('load_failed')
      setProducts([])
    } finally {
      setLoading(false)
    }
  }, [options?.featuredOnly])

  useEffect(() => {
    void refresh()

    const channel = supabase
      .channel('products-storefront')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, () => {
        void refresh()
      })
      .subscribe()

    return () => {
      void supabase.removeChannel(channel)
    }
  }, [refresh])

  return { products, loading, error, refresh }
}

import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { PromoBanner } from '@/types'

interface UsePromoBannersResult {
  banners: PromoBanner[]
  loading: boolean
  error: string | null
  refresh: () => Promise<void>
}

export function usePromoBanners(): UsePromoBannersResult {
  const [banners, setBanners] = useState<PromoBanner[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      if (!supabase) {
        setBanners([])
        setError('unavailable')
        return
      }

      const { data, error: qError } = await supabase
        .from('promo_banners')
        .select('*')
        .order('slot_order', { ascending: true })

      if (qError) {
        console.error(qError)
        setError('load_failed')
        setBanners([])
        return
      }

      const rows = (Array.isArray(data) ? (data as PromoBanner[]) : [])
        .filter((b) => b && b.id && b.is_active !== false)
        .sort((a, b) => (a.slot_order ?? 99) - (b.slot_order ?? 99))
        .slice(0, 4)

      setBanners(rows)
    } catch (err) {
      console.error(err)
      setError('load_failed')
      setBanners([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
    if (!supabase) return

    let channel: ReturnType<typeof supabase.channel> | null = null
    try {
      channel = supabase
        .channel('promo-banners-storefront')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'promo_banners' }, () => {
          void refresh()
        })
        .subscribe()
    } catch (err) {
      console.error(err)
    }

    return () => {
      if (channel && supabase) {
        void supabase.removeChannel(channel)
      }
    }
  }, [refresh])

  return { banners, loading, error, refresh }
}

import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { ContactSettings } from '@/types'

interface UseContactSettingsResult {
  settings: ContactSettings | null
  loading: boolean
  error: string | null
  refresh: () => Promise<void>
}

export function useContactSettings(): UseContactSettingsResult {
  const [settings, setSettings] = useState<ContactSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      if (!supabase) {
        setSettings(null)
        setError('unavailable')
        return
      }

      const { data, error: qError } = await supabase
        .from('contact_settings')
        .select('*')
        .limit(1)
        .maybeSingle()

      if (qError) {
        console.error(qError)
        setError('load_failed')
        setSettings(null)
        return
      }

      setSettings((data as ContactSettings) ?? null)
    } catch (err) {
      console.error(err)
      setError('load_failed')
      setSettings(null)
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
        .channel('contact-settings-storefront')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'contact_settings' },
          () => {
            void refresh()
          },
        )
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

  return { settings, loading, error, refresh }
}

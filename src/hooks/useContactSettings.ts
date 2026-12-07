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
      const { data, error: qError } = await supabase
        .from('contact_settings')
        .select('*')
        .limit(1)
        .maybeSingle()

      if (qError) throw qError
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
    const channel = supabase
      .channel('contact-settings-storefront')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'contact_settings' }, () => {
        void refresh()
      })
      .subscribe()
    return () => {
      void supabase.removeChannel(channel)
    }
  }, [refresh])

  return { settings, loading, error, refresh }
}

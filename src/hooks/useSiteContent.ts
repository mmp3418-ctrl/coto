import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { SiteContent } from '@/types'

export interface AboutContent {
  title_ar: string
  title_en: string
  mission_ar: string
  mission_en: string
  vision_ar: string
  vision_en: string
  values_ar: string
  values_en: string
}

export interface HeroContent {
  badge_ar: string
  badge_en: string
  title_ar: string
  title_en: string
  subtitle_ar: string
  subtitle_en: string
  bg_url: string
}

interface UseSiteContentResult {
  content: SiteContent | null
  about: AboutContent | null
  hero: HeroContent | null
  loading: boolean
  error: string | null
  refresh: () => Promise<void>
}

export function useSiteContent(): UseSiteContentResult {
  const [content, setContent] = useState<SiteContent | null>(null)
  const [about, setAbout] = useState<AboutContent | null>(null)
  const [hero, setHero] = useState<HeroContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      if (!supabase) {
        setContent(null)
        setAbout(null)
        setHero(null)
        setError('unavailable')
        return
      }

      const { data, error: qError } = await supabase
        .from('site_content')
        .select('*')
        .limit(1)
        .maybeSingle()

      if (qError) {
        console.error(qError)
        setError('load_failed')
        setContent(null)
        setAbout(null)
        setHero(null)
        return
      }

      const row = (data as SiteContent | null) ?? null
      setContent(row)

      if (row) {
        setAbout({
          title_ar: row.goal_title_ar ?? '',
          title_en: row.goal_title_en ?? '',
          mission_ar: row.goal_mission_ar || row.mission_ar || '',
          mission_en: row.goal_mission_en || row.mission_en || '',
          vision_ar: row.goal_vision_ar || row.vision_ar || '',
          vision_en: row.goal_vision_en || row.vision_en || '',
          values_ar: row.goal_values_ar || row.values_ar || '',
          values_en: row.goal_values_en || row.values_en || '',
        })
        setHero({
          badge_ar: row.hero_badge_ar ?? '',
          badge_en: row.hero_badge_en ?? '',
          title_ar: row.hero_title_ar ?? '',
          title_en: row.hero_title_en ?? '',
          subtitle_ar: row.hero_subtitle_ar ?? '',
          subtitle_en: row.hero_subtitle_en ?? '',
          bg_url: row.hero_bg_url ?? '',
        })
      } else {
        setAbout(null)
        setHero(null)
      }
    } catch (err) {
      console.error(err)
      setError('load_failed')
      setContent(null)
      setAbout(null)
      setHero(null)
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
        .channel('site-content-storefront')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'site_content' }, () => {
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

  return { content, about, hero, loading, error, refresh }
}

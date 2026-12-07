import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const FALLBACK_URL = 'https://teaeiobicnzullnizczi.supabase.co'
const FALLBACK_KEY = 'sb_publishable_ua-aKP7MStfMf2VyuVMihA_kt9simt8'

const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || FALLBACK_URL
const key =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() || FALLBACK_KEY

export const MEDIA_BUCKET = 'cottonix-media'

let client: SupabaseClient | null = null

try {
  client = createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      headers: { 'X-Client-Info': 'cottonix-storefront' },
    },
  })
} catch (err) {
  console.error('Storefront client init failed:', err)
}

export const supabase = client as SupabaseClient

export function resolveMediaUrl(pathOrUrl?: string | null): string | null {
  try {
    if (pathOrUrl == null) return null
    const raw = String(pathOrUrl).trim()
    if (!raw || raw === 'null' || raw === 'undefined') return null
    if (/^https?:\/\//i.test(raw) || raw.startsWith('data:') || raw.startsWith('blob:')) {
      return raw
    }
    if (!client) return null
    const cleaned = raw.replace(/^\/+/, '')
    const { data } = client.storage.from(MEDIA_BUCKET).getPublicUrl(cleaned)
    return data?.publicUrl || null
  } catch (err) {
    console.error('Media URL resolve failed:', err)
    return null
  }
}

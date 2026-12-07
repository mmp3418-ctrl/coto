import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string

if (!url || !key) {
  console.error('Missing storefront configuration.')
}

export const supabase = createClient(url ?? '', key ?? '', {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
})

export const MEDIA_BUCKET = 'cottonix-media'

export function resolveMediaUrl(pathOrUrl?: string | null): string | null {
  if (!pathOrUrl || !String(pathOrUrl).trim()) return null
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  const cleaned = pathOrUrl.replace(/^\/+/, '')
  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(cleaned)
  return data.publicUrl || null
}

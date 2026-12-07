import { useEffect, useState, type CSSProperties } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/i18n/LanguageContext'
import { usePromoBanners } from '@/hooks/usePromoBanners'
import { resolveMediaUrl } from '@/lib/supabase'
import type { PromoBanner } from '@/types'

function PromoFallback({ title }: { title: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#141416] via-[#19191D] to-[#0B0B0C] p-6 text-center">
      <svg width="48" height="48" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="8" y="14" width="48" height="36" rx="6" stroke="#D4AF37" strokeWidth="1.5" />
        <path
          d="M8 40l12-10 10 8 10-12 16 14"
          stroke="#F3D06B"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="22" cy="26" r="4" fill="#9E7B1E" />
      </svg>
      <span className="text-sm font-medium text-[rgba(243,208,107,0.85)]">{title}</span>
    </div>
  )
}

function PromoImage({ src, title }: { src: string | null; title: string }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return <PromoFallback title={title} />
  return (
    <img
      src={src}
      alt={title}
      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110 group-[.is-active]:scale-105"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

function pickText(ar?: string | null, en?: string | null, lang: 'ar' | 'en' = 'ar') {
  if (lang === 'ar') return ar || en || ''
  return en || ar || ''
}

export function PromoShowcase() {
  const { lang, t } = useLanguage()
  const { banners, loading } = usePromoBanners()
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (banners.length === 0) return
    setActive(0)
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % banners.length)
    }, 3400)
    return () => window.clearInterval(id)
  }, [banners.length])

  if (!loading && banners.length === 0) return null

  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            <span className="gold-text">{t.promo.sectionTitle}</span>
          </h2>
          <p className="mt-2 text-[var(--text-muted)]">{t.promo.sectionSubtitle}</p>
        </div>

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[4/5] animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]"
              />
            ))}
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {banners.map((card: PromoBanner, index) => {
              const title = pickText(card.title_ar, card.title_en, lang)
              const subtitle = pickText(card.subtitle_ar, card.subtitle_en, lang)
              const badge = pickText(card.badge_ar, card.badge_en, lang)
              const image = resolveMediaUrl(card.image_url)
              const isActive = active === index

              return (
                <motion.article
                  key={card.id}
                  initial={{ opacity: 0, y: 36, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -8 }}
                  onMouseEnter={() => setActive(index)}
                  className={`group luxury-frame relative aspect-[4/5] rounded-2xl ${
                    isActive ? 'is-active gold-glow' : ''
                  }`}
                  style={
                    {
                      animation: isActive ? 'pulse-gold 2.6s ease-in-out infinite' : undefined,
                    } as CSSProperties
                  }
                >
                  <div className="absolute inset-0 overflow-hidden rounded-2xl">
                    <PromoImage src={image} title={title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(11,11,12,0.94)] via-[rgba(11,11,12,0.4)] to-[rgba(11,11,12,0.08)]" />
                  </div>

                  {badge && (
                    <span className="absolute start-4 top-4 z-10 rounded-full border border-[rgba(212,175,55,0.45)] bg-[rgba(11,11,12,0.62)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-soft)] backdrop-blur-sm">
                      {badge}
                    </span>
                  )}

                  <div className="absolute inset-x-0 bottom-0 z-10 space-y-1.5 p-5">
                    <h3 className="text-lg font-semibold leading-snug text-[#FAF8F5]">{title}</h3>
                    {subtitle && (
                      <p className="text-sm leading-relaxed text-[rgba(250,248,245,0.72)]">
                        {subtitle}
                      </p>
                    )}
                    <p className="pt-1 text-[10px] uppercase tracking-[0.2em] text-[rgba(212,175,55,0.85)]">
                      {pickText(card.title_en, card.title_ar, lang === 'ar' ? 'en' : 'ar')}
                    </p>
                  </div>

                  <span className="corner-accent corner-accent-tl" aria-hidden="true" />
                  <span className="corner-accent corner-accent-br" aria-hidden="true" />
                </motion.article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

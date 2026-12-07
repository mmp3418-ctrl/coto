import { useEffect, useState, type CSSProperties } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/i18n/LanguageContext'
import { usePromoBanners } from '@/hooks/usePromoBanners'
import { resolveMediaUrl } from '@/lib/supabase'
import type { PromoBanner } from '@/types'

function PromoFallback({ title }: { title: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#141416] via-[#19191D] to-[#0B0B0C] p-4 text-center sm:gap-3 sm:p-6">
      <svg width="40" height="40" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="8" y="14" width="48" height="36" rx="6" stroke="#D4AF37" strokeWidth="1.5" />
        <path
          d="M8 40l12-10 10 8 10-12 16 14"
          stroke="#F3D06B"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="22" cy="26" r="4" fill="#9E7B1E" />
      </svg>
      <span className="line-clamp-2 px-2 text-xs font-medium text-[rgba(243,208,107,0.85)] sm:text-sm">
        {title}
      </span>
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
    <section className="relative overflow-x-hidden py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl lg:text-4xl">
            <span className="gold-text">{t.promo.sectionTitle}</span>
          </h2>
          <p className="mt-2 text-sm text-[var(--text-muted)] sm:text-base">
            {t.promo.sectionSubtitle}
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="min-h-[230px] animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] aspect-[4/3] sm:min-h-[260px]"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {banners.map((card: PromoBanner, index) => {
              const title = pickText(card.title_ar, card.title_en, lang)
              const subtitle = pickText(card.subtitle_ar, card.subtitle_en, lang)
              const badge = pickText(card.badge_ar, card.badge_en, lang)
              const image = resolveMediaUrl(card.image_url)
              const isActive = active === index

              return (
                <motion.article
                  key={card.id}
                  initial={{ opacity: 0, y: 28, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6 }}
                  onMouseEnter={() => setActive(index)}
                  className={`group luxury-frame relative aspect-[4/3] min-h-[230px] rounded-2xl sm:min-h-[260px] ${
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
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(11,11,12,0.94)] via-[rgba(11,11,12,0.42)] to-[rgba(11,11,12,0.08)]" />
                  </div>

                  {badge && (
                    <span className="absolute start-3 top-3 z-10 max-w-[70%] truncate rounded-full border border-[rgba(212,175,55,0.45)] bg-[rgba(11,11,12,0.62)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-soft)] backdrop-blur-sm sm:start-4 sm:top-4 sm:px-3">
                      {badge}
                    </span>
                  )}

                  <div className="absolute inset-x-0 bottom-0 z-10 space-y-1 p-4 sm:space-y-1.5 sm:p-5">
                    <h3 className="line-clamp-2 text-base font-semibold leading-snug text-[#FAF8F5] sm:text-lg">
                      {title}
                    </h3>
                    {subtitle && (
                      <p className="line-clamp-2 text-xs leading-relaxed text-[rgba(250,248,245,0.72)] sm:text-sm">
                        {subtitle}
                      </p>
                    )}
                    <p className="hidden pt-1 text-[10px] uppercase tracking-[0.2em] text-[rgba(212,175,55,0.85)] sm:block">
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

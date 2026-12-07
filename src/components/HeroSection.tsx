import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '@/i18n/LanguageContext'
import { useSiteContent } from '@/hooks/useSiteContent'
import { BrandLogo } from './BrandLogo'

const dust = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 47) % 100}%`,
  top: `${(i * 31) % 100}%`,
  delay: `${(i % 8) * 0.4}s`,
  size: 2 + (i % 3),
}))

export function HeroSection() {
  const { lang, t } = useLanguage()
  const { hero } = useSiteContent()
  const [bgReady, setBgReady] = useState(false)

  useEffect(() => {
    const img = new Image()
    img.src = '/hero-tissues-bg.jpg'
    img.onload = () => setBgReady(true)
    img.onerror = () => setBgReady(false)
  }, [])

  const badge =
    (lang === 'ar' ? hero?.badge_ar || hero?.badge_en : hero?.badge_en || hero?.badge_ar) ||
    t.hero.eyebrow
  const supporting =
    (lang === 'ar' ? hero?.title_ar || hero?.title_en : hero?.title_en || hero?.title_ar) || ''
  const subtitle =
    (lang === 'ar'
      ? hero?.subtitle_ar || hero?.subtitle_en
      : hero?.subtitle_en || hero?.subtitle_ar) || t.hero.subtitle

  return (
    <section className="relative isolate min-h-[88vh] overflow-hidden">
      <div className="absolute inset-0 hero-silk-fallback" aria-hidden="true" />
      {bgReady && (
        <div
          className="absolute inset-0 scale-105 bg-cover bg-center bg-no-repeat opacity-90"
          style={{ backgroundImage: "url('/hero-tissues-bg.jpg')" }}
          aria-hidden="true"
        />
      )}
      <div className="absolute inset-0 hero-tissue-scrim" aria-hidden="true" />
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 28%, rgba(11,11,12,0.62) 100%)',
        }}
        aria-hidden="true"
      />

      {dust.map((p) => (
        <span
          key={p.id}
          className="dust-particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
          }}
        />
      ))}

      <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl space-y-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
            {badge}
          </p>
          <div className="flex items-center gap-4">
            <BrandLogo size="lg" withText={false} linkToHome={false} />
            <h1 className="font-display text-5xl font-bold leading-none sm:text-6xl lg:text-7xl">
              <span className="gold-text">{t.hero.title}</span>
            </h1>
          </div>
          {supporting && (
            <p className="max-w-xl text-xl font-medium leading-snug text-[var(--text)] sm:text-2xl">
              {supporting}
            </p>
          )}
          <p className="max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {subtitle}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/products"
              className="focus-ring inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#9E7B1E] via-[#D4AF37] to-[#F3D06B] px-6 py-3 text-sm font-bold text-[#0B0B0C] shadow-[0_12px_32px_rgba(212,175,55,0.28)] transition hover:brightness-105"
            >
              {t.hero.ctaProducts}
            </Link>
            <Link
              to="/contact"
              className="focus-ring inline-flex items-center justify-center rounded-xl border border-[rgba(212,175,55,0.45)] bg-[var(--card-glass)] px-6 py-3 text-sm font-semibold text-[var(--text)] backdrop-blur-sm transition hover:gold-glow"
            >
              {t.hero.ctaContact}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

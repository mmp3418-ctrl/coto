import { motion } from 'framer-motion'
import { useSiteContent } from '@/hooks/useSiteContent'
import { useLanguage } from '@/i18n/LanguageContext'

export function AboutPage() {
  const { lang, t } = useLanguage()
  const { about, loading } = useSiteContent()

  const pageTitle =
    (lang === 'ar' ? about?.title_ar : about?.title_en) || t.about.title

  const cards = [
    {
      key: 'mission',
      title: t.about.mission,
      body:
        (lang === 'ar'
          ? about?.mission_ar || about?.mission_en
          : about?.mission_en || about?.mission_ar) || t.about.fallbackMission,
    },
    {
      key: 'vision',
      title: t.about.vision,
      body:
        (lang === 'ar'
          ? about?.vision_ar || about?.vision_en
          : about?.vision_en || about?.vision_ar) || t.about.fallbackVision,
    },
    {
      key: 'values',
      title: t.about.values,
      body:
        (lang === 'ar'
          ? about?.values_ar || about?.values_en
          : about?.values_en || about?.values_ar) || t.about.fallbackValues,
    },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-12 max-w-2xl">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">
          <span className="gold-text">{pageTitle}</span>
        </h1>
        <p className="mt-3 text-[var(--text-muted)]">{t.about.subtitle}</p>
      </header>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-56 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
          {cards.map((card, i) => (
            <motion.article
              key={card.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="luxury-card relative h-full min-h-[200px] rounded-2xl p-4 sm:min-h-[220px] sm:p-6"
            >
              <span className="corner-accent corner-accent-tl" aria-hidden="true" />
              <span className="corner-accent corner-accent-br" aria-hidden="true" />
              <div className="relative z-[1]">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
                  0{i + 1}
                </p>
                <h2 className="mt-3 font-display text-xl font-semibold sm:text-2xl">{card.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] whitespace-pre-line sm:mt-4">
                  {card.body}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  )
}

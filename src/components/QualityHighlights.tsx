import { motion } from 'framer-motion'
import { useLanguage } from '@/i18n/LanguageContext'

const icons = [
  <path
    key="1"
    d="M12 3c4 5 7 8.5 7 12a7 7 0 1 1-14 0c0-3.5 3-7 7-12Z"
    stroke="currentColor"
    strokeWidth="1.6"
  />,
  <path
    key="2"
    d="M12 3v4M8 5l2 3M16 5l-2 3M5 10h14M7 14h10M9 18h6"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
  />,
  <path
    key="3"
    d="M6 8h12v12H6V8Zm3-3h6v3H9V5Zm0 8h6M9 16h4"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
  />,
  <path
    key="4"
    d="M4 18V8l8-4 8 4v10M8 18v-5h8v5"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinejoin="round"
  />,
]

export function QualityHighlights() {
  const { t } = useLanguage()

  return (
    <section className="overflow-x-hidden border-y border-[var(--border)] bg-[var(--bg-elevated)] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl lg:text-4xl">
            <span className="gold-text">{t.quality.title}</span>
          </h2>
          <p className="mt-2 text-sm text-[var(--text-muted)] sm:text-base">{t.quality.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {t.quality.items.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="luxury-card h-full rounded-2xl p-4 sm:p-6"
            >
              <span className="corner-accent corner-accent-tl opacity-60" aria-hidden="true" />
              <div className="relative z-[1]">
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(212,175,55,0.4)] bg-[rgba(212,175,55,0.06)] text-[var(--accent)] sm:mb-4">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    {icons[i]}
                  </svg>
                </div>
                <h3 className="line-clamp-1 text-base font-semibold sm:text-lg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{item.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

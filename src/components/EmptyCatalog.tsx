import { useLanguage } from '@/i18n/LanguageContext'

export function EmptyCatalog({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage()

  return (
    <div
      className={`luxury-card relative flex flex-col items-center justify-center rounded-2xl border-dashed text-center ${
        compact ? 'px-6 py-12' : 'px-8 py-20'
      }`}
    >
      <span className="corner-accent corner-accent-tl opacity-50" aria-hidden="true" />
      <span className="corner-accent corner-accent-br opacity-50" aria-hidden="true" />
      <div className="relative z-[1] flex flex-col items-center">
        <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[rgba(212,175,55,0.4)] bg-[rgba(212,175,55,0.06)] text-[var(--accent)]">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
            <path d="M3 9h18M8 13h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </div>
        <p className="max-w-md text-lg font-semibold text-[var(--text)]">{t.emptyCatalog}</p>
        <p className="mt-2 max-w-sm text-sm text-[var(--text-muted)]">{t.emptyCatalogHint}</p>
      </div>
    </div>
  )
}

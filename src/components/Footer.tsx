import { Link } from 'react-router-dom'
import { BrandLogo } from './BrandLogo'
import { useLanguage } from '@/i18n/LanguageContext'

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div className="max-w-sm space-y-3">
          <BrandLogo size="md" />
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">{t.tagline}</p>
        </div>

        <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3" aria-label="Footer">
          {[
            { to: '/', label: t.nav.home },
            { to: '/products', label: t.nav.products },
            { to: '/cart', label: t.nav.cart },
            { to: '/about', label: t.nav.about },
            { to: '/contact', label: t.nav.contact },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="focus-ring rounded-md py-1 text-[var(--text-muted)] transition hover:text-[var(--accent)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-[var(--border)] py-4 text-center text-xs text-[var(--text-muted)]">
        © {year} {t.brand} · Cottonix
      </div>
    </footer>
  )
}

import type { ReactNode } from 'react'
import { useContactSettings } from '@/hooks/useContactSettings'
import { useLanguage } from '@/i18n/LanguageContext'
import {
  buildWhatsAppUrl,
  channelDial,
  channelDisplay,
  channelLabel,
  getAddress,
  getFacebook,
  getMapUrl,
  getPhoneChannels,
  getWhatsAppChannels,
  getWorkingHours,
} from '@/lib/contact'

export function ContactPage() {
  const { lang, t } = useLanguage()
  const { settings, loading } = useContactSettings()

  const whatsapp = getWhatsAppChannels(settings)
  const phones = getPhoneChannels(settings)
  const address = getAddress(settings, lang)
  const hours = getWorkingHours(settings, lang)
  const map = getMapUrl(settings)
  const facebook = getFacebook(settings)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-12 max-w-2xl">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">
          <span className="gold-text">{t.contact.title}</span>
        </h1>
        <p className="mt-3 text-[var(--text-muted)]">{t.contact.subtitle}</p>
      </header>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-36 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <ContactCard title={t.contact.whatsapp}>
            {whatsapp.length === 0 ? (
              <p className="text-sm text-[var(--text-muted)]">—</p>
            ) : (
              <ul className="space-y-3">
                {whatsapp.map((ch, i) => {
                  const dial = channelDial(ch)
                  const label = channelLabel(ch, lang)
                  return (
                    <li key={`${dial}-${i}`} className="space-y-0.5">
                      {label && label !== channelDisplay(ch) && (
                        <p className="text-xs text-[var(--text-muted)]">{label}</p>
                      )}
                      <a
                        href={buildWhatsAppUrl(
                          dial,
                          lang === 'ar' ? 'مرحباً كوتونيكس' : 'Hello Cottonix',
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring inline-flex rounded-lg text-[var(--accent-soft)] underline-offset-4 hover:underline"
                        dir="ltr"
                      >
                        {channelDisplay(ch)}
                      </a>
                    </li>
                  )
                })}
              </ul>
            )}
          </ContactCard>

          <ContactCard title={t.contact.phone}>
            {phones.length === 0 ? (
              <p className="text-sm text-[var(--text-muted)]">—</p>
            ) : (
              <ul className="space-y-3">
                {phones.map((ch, i) => {
                  const dial = channelDial(ch)
                  const label = channelLabel(ch, lang)
                  return (
                    <li key={`${dial}-${i}`} className="space-y-0.5">
                      {label && label !== channelDisplay(ch) && (
                        <p className="text-xs text-[var(--text-muted)]">{label}</p>
                      )}
                      <a
                        href={`tel:${dial}`}
                        className="focus-ring inline-flex rounded-lg text-[var(--text)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
                        dir="ltr"
                      >
                        {channelDisplay(ch)}
                      </a>
                    </li>
                  )
                })}
              </ul>
            )}
          </ContactCard>

          <ContactCard title={t.contact.address}>
            <p className="text-sm leading-relaxed text-[var(--text-muted)] whitespace-pre-line">
              {address || '—'}
            </p>
            {map && (
              <a
                href={map}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring mt-3 inline-flex text-sm font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
              >
                {t.contact.map}
              </a>
            )}
          </ContactCard>

          <ContactCard title={t.contact.hours}>
            <p className="text-sm leading-relaxed text-[var(--text-muted)] whitespace-pre-line">
              {hours || '—'}
            </p>
            {facebook && (
              <a
                href={facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring mt-3 inline-flex text-sm font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
              >
                {t.contact.facebook}
              </a>
            )}
          </ContactCard>
        </div>
      )}
    </div>
  )
}

function ContactCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="luxury-card h-full rounded-2xl p-4 sm:p-6">
      <span className="corner-accent corner-accent-tl opacity-70" aria-hidden="true" />
      <span className="corner-accent corner-accent-br opacity-70" aria-hidden="true" />
      <div className="relative z-[1]">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          {title}
        </h2>
        <div className="mt-4">{children}</div>
      </div>
    </article>
  )
}

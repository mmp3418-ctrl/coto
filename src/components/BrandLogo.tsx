import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '@/i18n/LanguageContext'

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  withText?: boolean
  linkToHome?: boolean
  className?: string
}

const sizeMap = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-14 w-14',
  xl: 'h-20 w-20',
}

function EmblemFallback({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="2" y="2" width="60" height="60" rx="14" stroke="#D4AF37" strokeWidth="2" />
      <rect x="8" y="8" width="48" height="48" rx="10" stroke="#F3D06B" strokeWidth="1" opacity="0.55" />
      <path
        d="M18 38c6-14 22-14 28 0"
        stroke="#D4AF37"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M22 34c4-8 16-8 20 0"
        stroke="#F3D06B"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
      <circle cx="32" cy="24" r="3.5" fill="#D4AF37" />
    </svg>
  )
}

export function BrandLogo({
  size = 'md',
  withText = true,
  linkToHome = true,
  className = '',
}: BrandLogoProps) {
  const { lang, t } = useLanguage()
  const [imgFailed, setImgFailed] = useState(false)

  const mark = (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[rgba(212,175,55,0.45)] bg-[var(--bg-elevated)] p-[2px] shadow-[0_0_0_1px_rgba(158,123,30,0.2),0_8px_24px_rgba(212,175,55,0.12)] ${sizeMap[size]}`}
    >
      <span className="absolute inset-0 rounded-[10px] bg-gradient-to-br from-[rgba(243,208,107,0.2)] via-transparent to-[rgba(158,123,30,0.15)]" />
      {imgFailed ? (
        <EmblemFallback className="relative z-[1] h-full w-full p-1" />
      ) : (
        <img
          src="/logo.jpeg"
          alt={t.brand}
          className="relative z-[1] h-full w-full rounded-[9px] object-cover"
          onError={() => setImgFailed(true)}
        />
      )}
    </span>
  )

  const content = (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {mark}
      {withText && (
        <span className="flex flex-col leading-tight">
          <span className="font-display text-lg font-semibold tracking-wide gold-text sm:text-xl">
            {lang === 'ar' ? t.brand : 'Cottonix'}
          </span>
          <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
            {lang === 'ar' ? 'Cottonix' : 'كوتونيكس'}
          </span>
        </span>
      )}
    </span>
  )

  if (!linkToHome) return content
  return (
    <Link to="/" className="focus-ring rounded-xl" aria-label={t.brand}>
      {content}
    </Link>
  )
}

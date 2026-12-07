import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { translations, type TranslationTree } from './translations'
import type { Lang } from '@/types'

interface LanguageContextValue {
  lang: Lang
  dir: 'rtl' | 'ltr'
  t: TranslationTree
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)
const STORAGE_KEY = 'cottonix-lang'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'en' ? 'en' : 'ar'
  })

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    localStorage.setItem(STORAGE_KEY, next)
  }, [])

  const toggleLang = useCallback(() => {
    setLang(lang === 'ar' ? 'en' : 'ar')
  }, [lang, setLang])

  const dir: 'rtl' | 'ltr' = lang === 'ar' ? 'rtl' : 'ltr'
  const t = translations[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    document.body.classList.toggle('lang-en', lang === 'en')
    document.body.classList.toggle('lang-ar', lang === 'ar')
  }, [lang, dir])

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, dir, t, setLang, toggleLang }),
    [lang, dir, t, setLang, toggleLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}

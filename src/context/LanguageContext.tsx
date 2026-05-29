import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Lang } from '../types/plan'

interface LanguageContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (text: { en: string; fr: string }) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('fr')

  const t = (text: { en: string; fr: string }) => text[lang]

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode
} from 'react'
import enUS from '../components/Strings/en-US/Resources'
import zhCN from '../components/Strings/zh-CN/Resources'
import galleryEnUS from '../gallery/Strings/en-US/Resources'
import galleryZhCN from '../gallery/Strings/zh-CN/Resources'

export type Locale = 'en-US' | 'zh-CN'
export type I18nValues = Record<string, string | number | boolean | null | undefined>
export type ResourceMap = Record<string, string>

const bundles: Record<Locale, ResourceMap> = {
  'en-US': { ...enUS, ...galleryEnUS },
  'zh-CN': { ...zhCN, ...galleryZhCN }
}

export const normalizeLocale = (locale?: string): Locale => {
  const normalized = (locale || 'en-US').toLowerCase()
  if (normalized.startsWith('zh')) return 'zh-CN'
  return 'en-US'
}

const format = (value: string, values?: I18nValues) => {
  if (!values) return value
  return value.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''))
}

type I18nContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string, values?: I18nValues) => string
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children, initialLocale }: { children: ReactNode; initialLocale?: string }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const stored = localStorage.getItem('winui-locale')
    return normalizeLocale(stored || initialLocale || navigator.language)
  })

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    localStorage.setItem('winui-locale', next)
    document.documentElement.lang = next
  }, [])

  const t = useCallback((key: string, values?: I18nValues) => {
    const value = bundles[locale][key] ?? bundles['en-US'][key] ?? key
    return format(value, values)
  }, [locale])

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}

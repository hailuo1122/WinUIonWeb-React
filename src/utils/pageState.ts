import { useCallback, useEffect, useState } from 'react'

const FAVORITES_KEY = 'winui-favorites'
const RECENT_VISITS_KEY = 'winui-recent-visits'
const DEFAULT_RECENT_VISITS = ['button', 'combobox', 'slider', 'toggleswitch', 'splitview']

const readFavorites = (): string[] => {
  try {
    const value = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

const writeFavorites = (favorites: string[]) => {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
  window.dispatchEvent(new CustomEvent('winui-favorites-changed', { detail: favorites }))
}

const resolveAppTheme = (): 'light' | 'dark' => {
  const appThemeSetting = localStorage.getItem('winui-theme-setting')
  if (appThemeSetting === 'dark' || appThemeSetting === 'light') return appThemeSetting
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function usePageState(pageKey: string) {
  const [favorites, setFavorites] = useState<string[]>(() => readFavorites())
  const [isFavorite, setIsFavorite] = useState(() => readFavorites().includes(pageKey))
  const [pageTheme, setPageTheme] = useState<'light' | 'dark'>(resolveAppTheme)

  const syncFavorites = useCallback(() => {
    const next = readFavorites()
    setFavorites(next)
    setIsFavorite(next.includes(pageKey))
  }, [pageKey])

  useEffect(() => {
    const onGalleryThemeToggle = (event: Event) => {
      const detail = (event as CustomEvent).detail
      if (detail === pageKey) {
        setPageTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
      }
    }

    window.addEventListener('storage', syncFavorites)
    window.addEventListener('winui-favorites-changed', syncFavorites)
    window.addEventListener('win-gallery-theme-toggle', onGalleryThemeToggle)
    return () => {
      window.removeEventListener('storage', syncFavorites)
      window.removeEventListener('winui-favorites-changed', syncFavorites)
      window.removeEventListener('win-gallery-theme-toggle', onGalleryThemeToggle)
    }
  }, [pageKey, syncFavorites])

  const toggleTheme = useCallback(() => {
    setPageTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  const toggleFavorite = useCallback(() => {
    const current = readFavorites()
    const next = current.includes(pageKey)
      ? current.filter((key) => key !== pageKey)
      : [...current, pageKey]
    writeFavorites(next)
    setFavorites(next)
    setIsFavorite(next.includes(pageKey))
  }, [pageKey])

  return {
    favorites,
    isFavorite,
    pageTheme,
    toggleTheme,
    toggleFavorite
  }
}

export const getStoredFavorites = readFavorites
export const favoritesStorageKey = FAVORITES_KEY

export function getStoredRecentVisits(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(RECENT_VISITS_KEY) || 'null')
    if (Array.isArray(value) && value.length > 0) {
      return value.filter((item): item is string => typeof item === 'string')
    }
  } catch {
    /* ignore */
  }
  return [...DEFAULT_RECENT_VISITS]
}

export function recordRecentVisit(pageKey: string) {
  if (!pageKey || pageKey === 'home' || pageKey === 'settings') return
  const next = [pageKey, ...getStoredRecentVisits().filter((id) => id !== pageKey)].slice(0, 12)
  localStorage.setItem(RECENT_VISITS_KEY, JSON.stringify(next))
  window.dispatchEvent(new CustomEvent('winui-recent-visits-changed', { detail: next }))
}

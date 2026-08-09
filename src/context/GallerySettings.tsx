import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from 'react'
import {
  DefaultNavigationTransitionInfo,
  normalizeNavigationTransitionInfo,
  parseNavigationTransitionInfo,
  stringifyNavigationTransitionInfo,
  type NavigationTransitionInfo
} from '../utils/navigationTransitionInfo'

export type ThemeSetting = 'system' | 'light' | 'dark'
export type MaterialSetting = 'mica' | 'acrylic'
export type NavPosition = 'Auto' | 'Top' | 'Left' | 'LeftCompact' | 'LeftMinimal'

type GallerySettingsValue = {
  themeSetting: ThemeSetting
  setThemeSetting: (value: ThemeSetting) => void
  materialSetting: MaterialSetting
  setMaterialSetting: (value: MaterialSetting) => void
  navPosition: NavPosition
  setNavPosition: (value: NavPosition) => void
  navigationTransitionInfo: NavigationTransitionInfo
  setNavigationTransitionInfo: (value: NavigationTransitionInfo) => void
  resolvedTheme: 'light' | 'dark'
  isElectron: boolean
  currentPage: string
  setCurrentPage: (page: string) => void
}

const GallerySettingsContext = createContext<GallerySettingsValue | null>(null)

const readStoredSetting = <T extends string>(key: string, fallback: T, allowed: readonly T[]): T => {
  const value = localStorage.getItem(key)
  return allowed.includes(value as T) ? (value as T) : fallback
}

function resolveTheme(themeSetting: ThemeSetting): 'light' | 'dark' {
  if (themeSetting === 'light' || themeSetting === 'dark') return themeSetting
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function GallerySettingsProvider({ children }: { children: ReactNode }) {
  const [themeSetting, setThemeSettingState] = useState<ThemeSetting>(() =>
    readStoredSetting('winui-theme-setting', 'system', ['system', 'light', 'dark'] as const)
  )
  const [materialSetting, setMaterialSettingState] = useState<MaterialSetting>(() =>
    readStoredSetting('winui-material-setting', 'mica', ['mica', 'acrylic'] as const)
  )
  const [navPosition, setNavPositionState] = useState<NavPosition>(() =>
    readStoredSetting('winui-nav-position', 'Auto', ['Auto', 'Top', 'Left', 'LeftCompact', 'LeftMinimal'] as const)
  )
  const [navigationTransitionInfo, setNavigationTransitionInfoState] = useState<NavigationTransitionInfo>(() =>
    parseNavigationTransitionInfo(
      localStorage.getItem('winui-navigation-transition-info'),
      DefaultNavigationTransitionInfo
    )
  )
  const [currentPage, setCurrentPage] = useState('home')
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>(() => resolveTheme(themeSetting))
  const isElectron = Boolean(window.__WINUI_ELECTRON__)

  const setThemeSetting = useCallback((value: ThemeSetting) => {
    setThemeSettingState(value)
    localStorage.setItem('winui-theme-setting', value)
  }, [])

  const setMaterialSetting = useCallback((value: MaterialSetting) => {
    setMaterialSettingState(value)
    localStorage.setItem('winui-material-setting', value)
  }, [])

  const setNavPosition = useCallback((value: NavPosition) => {
    setNavPositionState(value)
    localStorage.setItem('winui-nav-position', value)
  }, [])

  const setNavigationTransitionInfo = useCallback((value: NavigationTransitionInfo) => {
    const normalized = normalizeNavigationTransitionInfo(value)
    setNavigationTransitionInfoState(normalized)
    localStorage.setItem('winui-navigation-transition-info', stringifyNavigationTransitionInfo(normalized))
  }, [])

  useEffect(() => {
    const apply = () => {
      const theme = resolveTheme(themeSetting)
      setResolvedTheme(theme)
      const html = document.documentElement
      html.dataset.theme = theme
      html.dataset.material = materialSetting
      html.classList.remove('theme-light', 'theme-dark')
      if (themeSetting === 'light') html.classList.add('theme-light')
      else if (themeSetting === 'dark') html.classList.add('theme-dark')
      // system：不强制 class，交给 theme.css 的 prefers-color-scheme
    }
    apply()

    if (themeSetting !== 'system') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => apply()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [themeSetting, materialSetting])

  const value = useMemo(
    () => ({
      themeSetting,
      setThemeSetting,
      materialSetting,
      setMaterialSetting,
      navPosition,
      setNavPosition,
      navigationTransitionInfo,
      setNavigationTransitionInfo,
      resolvedTheme,
      isElectron,
      currentPage,
      setCurrentPage
    }),
    [
      themeSetting,
      setThemeSetting,
      materialSetting,
      setMaterialSetting,
      navPosition,
      setNavPosition,
      navigationTransitionInfo,
      setNavigationTransitionInfo,
      resolvedTheme,
      isElectron,
      currentPage
    ]
  )

  return <GallerySettingsContext.Provider value={value}>{children}</GallerySettingsContext.Provider>
}

export function useGallerySettings() {
  const ctx = useContext(GallerySettingsContext)
  if (!ctx) throw new Error('useGallerySettings must be used within GallerySettingsProvider')
  return ctx
}

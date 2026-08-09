import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { useI18n } from '../i18n'
import WinScrollViewer from './WinScrollViewer'
import WinTextBlock from './WinTextBlock'
import './WinNavigationView.css'

export type NavMenuItem = {
  Tag: string
  Icon?: string
  Content: string
  SelectsOnInvoked?: boolean
  MenuItems?: NavMenuItem[]
}

type Props = {
  className?: string
  MenuItems?: NavMenuItem[]
  SelectedItem?: NavMenuItem | null
  PaneDisplayMode?: string
  IsPaneOpen?: boolean
  onIsPaneOpenChange?: (open: boolean) => void
  IsBackButtonVisible?: string
  IsPaneToggleButtonVisible?: boolean
  IsSettingsVisible?: boolean
  IsBackEnabled?: boolean
  AlwaysShowHeader?: boolean
  Header?: string
  children?: ReactNode
  onItemInvoked?: (item: NavMenuItem) => void
  onSettingsInvoked?: () => void
  onBackRequested?: () => void
}

export function WinNavigationView({
  className = '',
  MenuItems = [],
  SelectedItem = null,
  PaneDisplayMode = 'Auto',
  IsPaneOpen = true,
  onIsPaneOpenChange,
  IsPaneToggleButtonVisible = false,
  IsSettingsVisible = true,
  IsBackEnabled = false,
  AlwaysShowHeader = false,
  IsBackButtonVisible = 'Collapsed',
  Header,
  children,
  onItemInvoked,
  onSettingsInvoked,
  onBackRequested
}: Props) {
  const { t } = useI18n()
  const isTop = PaneDisplayMode === 'Top'
  const selectedTag = SelectedItem?.Tag ?? ''
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (!selectedTag) return
    for (const item of MenuItems) {
      if (item.MenuItems?.some((child) => child.Tag === selectedTag)) {
        setExpanded((prev) => ({ ...prev, [item.Tag]: true }))
      }
    }
  }, [MenuItems, selectedTag])

  const shellClasses = useMemo(
    () =>
      [
        'win-nav-shell',
        isTop ? 'is-top' : 'is-left',
        className,
        IsPaneOpen ? '' : 'is-pane-hidden'
      ]
        .filter(Boolean)
        .join(' '),
    [isTop, IsPaneOpen, className]
  )

  const renderItem = (item: NavMenuItem) => {
    const childrenItems = item.MenuItems
    if (!childrenItems?.length) {
      return (
        <div
          key={item.Tag}
          className={`win-nav-item ${selectedTag === item.Tag ? 'is-selected' : ''}`}
          role="button"
          onClick={() => onItemInvoked?.(item)}
        >
          {item.Icon ? <span className="icon">{item.Icon}</span> : null}
          <WinTextBlock className="label" Text={item.Content} />
        </div>
      )
    }

    const childSelected = childrenItems.some((child) => child.Tag === selectedTag)
    const isExpanded = expanded[item.Tag] ?? childSelected

    return (
      <div
        key={item.Tag}
        className={`win-nav-group ${isExpanded ? 'is-expanded' : ''} ${childSelected ? 'is-child-selected' : ''}`}
      >
        <div
          className="win-nav-item win-nav-group-header"
          role="button"
          onClick={() => setExpanded((prev) => ({ ...prev, [item.Tag]: !isExpanded }))}
        >
          {item.Icon ? <span className="icon">{item.Icon}</span> : null}
          <WinTextBlock className="label" Text={item.Content} />
          <span className="icon win-nav-group-chevron">&#xE70D;</span>
        </div>
        {isExpanded ? (
          <div className="win-nav-group-children">
            {childrenItems.map((child) => (
              <div
                key={child.Tag}
                className={`win-nav-item ${selectedTag === child.Tag ? 'is-selected' : ''}`}
                role="button"
                onClick={() => onItemInvoked?.(child)}
              >
                {child.Icon ? <span className="icon">{child.Icon}</span> : null}
                <WinTextBlock className="label" Text={child.Content} />
              </div>
            ))}
          </div>
        ) : null}
      </div>
    )
  }

  const menu = <div className="win-nav-menu">{MenuItems.map(renderItem)}</div>

  const settingsItem = IsSettingsVisible ? (
    <div
      className={`win-nav-item win-nav-settings-item ${selectedTag === 'settings' ? 'is-selected' : ''}`}
      role="button"
      onClick={() => onSettingsInvoked?.()}
    >
      <span className="icon">&#xE713;</span>
      <WinTextBlock className="label" Text={t('text.settings')} />
    </div>
  ) : null

  return (
    <div className={shellClasses}>
      {isTop ? (
        <nav className="win-nav-top-bar">
          {menu}
          {settingsItem}
        </nav>
      ) : (
        <nav className={`win-nav-left-panel ${IsPaneOpen ? '' : 'is-compact'}`.trim()}>
          {IsPaneToggleButtonVisible ? (
            <div className="win-nav-pane-command-row">
              <button
                type="button"
                className="win-nav-hamburger"
                aria-label={t('text.navigation-menu')}
                onClick={() => onIsPaneOpenChange?.(!IsPaneOpen)}
              >
                <span className="icon">&#xE700;</span>
              </button>
            </div>
          ) : null}
          <div className="win-nav-pane-surface">
            <WinScrollViewer
              className="win-nav-left-scrollable"
              VerticalScrollMode="Auto"
              VerticalScrollBarVisibility="Auto"
              HorizontalScrollMode="Disabled"
              HorizontalScrollBarVisibility="Disabled"
            >
              {menu}
            </WinScrollViewer>
            {settingsItem ? <div className="win-nav-footer">{settingsItem}</div> : null}
          </div>
        </nav>
      )}
      <div className="win-nav-content">
        <div className="win-nav-content-inner">
          {Header && AlwaysShowHeader ? (
            <div className="win-nav-content-header">
              {IsBackButtonVisible !== 'Collapsed' && IsBackEnabled ? (
                <button
                  type="button"
                  className="win-nav-content-back"
                  aria-label={t('text.back')}
                  onClick={() => onBackRequested?.()}
                >
                  <span className="icon">&#xE72B;</span>
                </button>
              ) : null}
              <span className="win-nav-content-header-text">{Header}</span>
            </div>
          ) : null}
          {children}
        </div>
      </div>
    </div>
  )
}

export default WinNavigationView

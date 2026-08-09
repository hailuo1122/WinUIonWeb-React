import { useEffect, useState, type ReactNode } from 'react'
import { useI18n } from '../i18n'
import WinTextBlock from './WinTextBlock'
import './WinTitleBar.css'

type Props = {
  Title?: string
  Subtitle?: string
  IconSource?: string
  IsBackButtonVisible?: boolean
  IsBackButtonEnabled?: boolean
  IsPaneToggleButtonVisible?: boolean
  TitleBarContentHorizontalAlignment?: string
  className?: string
  children?: ReactNode
  rightHeader?: ReactNode
  onBackRequested?: () => void
  onPaneToggleRequested?: () => void
}

export function WinTitleBar({
  Title = '',
  Subtitle = '',
  IconSource,
  IsBackButtonVisible = false,
  IsBackButtonEnabled = true,
  IsPaneToggleButtonVisible = false,
  TitleBarContentHorizontalAlignment = 'Center',
  className = '',
  children,
  rightHeader,
  onBackRequested,
  onPaneToggleRequested
}: Props) {
  const { t } = useI18n()
  const [maximized, setMaximized] = useState(false)
  const isElectron = Boolean(window.__WINUI_ELECTRON__)

  useEffect(() => {
    if (!window.windowControls) return
    void window.windowControls.isMaximized().then(setMaximized)
    return window.windowControls.onMaximizedChanged(setMaximized)
  }, [])

  return (
    <div
      className={[
        'win-titlebar',
        'is-expanded-height',
        className
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="win-titlebar-left-padding" aria-hidden />

      {IsBackButtonVisible ? (
        <button
          className="win-titlebar-back-button"
          type="button"
          disabled={!IsBackButtonEnabled}
          aria-label={t('text.back')}
          onClick={onBackRequested}
        >
          <span className="icon" aria-hidden>
            &#xE72B;
          </span>
        </button>
      ) : null}

      {IsPaneToggleButtonVisible ? (
        <button
          className="win-titlebar-pane-toggle-button"
          type="button"
          aria-label={t('text.navigation-menu')}
          onClick={onPaneToggleRequested}
        >
          <span className="icon" aria-hidden>
            &#xE700;
          </span>
        </button>
      ) : null}

      <div className="win-titlebar-left-header-padding" aria-hidden />

      {IconSource ? (
        <div className="win-titlebar-icon" aria-hidden>
          <img src={IconSource} alt="" />
        </div>
      ) : null}

      {Title ? (
        <WinTextBlock className="win-titlebar-title" Text={Title} TextTrimming="CharacterEllipsis" TextWrapping="NoWrap" />
      ) : null}

      {Subtitle ? (
        <WinTextBlock
          className="win-titlebar-subtitle"
          Text={Subtitle}
          TextTrimming="CharacterEllipsis"
          TextWrapping="NoWrap"
        />
      ) : null}

      {children ? (
        <div
          className={[
            'win-titlebar-content',
            TitleBarContentHorizontalAlignment === 'Stretch' ? 'is-content-stretch' : ''
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {children}
        </div>
      ) : null}

      {rightHeader ? <div className="win-titlebar-right-header">{rightHeader}</div> : null}

      <div className="win-titlebar-min-drag-region" aria-hidden />

      {isElectron ? (
        <div className="win-titlebar-window-controls">
          <button type="button" aria-label="Minimize" onClick={() => void window.windowControls?.minimize()}>
            &#xE921;
          </button>
          <button type="button" aria-label="Maximize" onClick={() => void window.windowControls?.maximize()}>
            {maximized ? '\uE923' : '\uE922'}
          </button>
          <button
            type="button"
            className="is-close"
            aria-label="Close"
            onClick={() => void window.windowControls?.close()}
          >
            &#xE8BB;
          </button>
        </div>
      ) : (
        <div className="win-titlebar-right-padding" aria-hidden />
      )}
    </div>
  )
}

export default WinTitleBar
